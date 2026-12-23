// A station links to the original step so a recipe only has one source of truth.
function stationsFor(recipe) {
  if (recipe.stations) return recipe.stations;
  // Personal entries keep the exact order supplied in the editor.
  const length = recipe.steps.length;
  const phases =
    length > 2
      ? ["Vorbereiten", "Zubereiten", "Anrichten"]
      : length === 2
        ? ["Vorbereiten", "Zubereiten"]
        : ["Zubereiten"];
  return phases.map((name, i) => {
    const start = Math.floor((i * length) / phases.length);
    return {
      name,
      tasks: recipe.steps
        .slice(start, Math.floor(((i + 1) * length) / phases.length))
        .map((s, j) => {
          return {
            step: start + j,
            title: "Schritt " + (start + j + 1),
            seconds: secondsIn(s),
          };
        }),
    };
  });
}
// Erste Zeitangabe eines Schritts. Bei Spannen zählt der kleinere Wert.
function secondsIn(text) {
  const time = text.match(
    /(\d*\s?[½¼¾]|\d+(?:[.,]\d+)?)(?:\s*(?:[-–]|bis)\s*[\d.,½¼¾]+)?\s*(Min|Sek|Stunde|Std)(?:uten?|unden?|n)?(?![a-zäöü])/i,
  );
  if (!time) return 0;
  const part = { "½": 0.5, "¼": 0.25, "¾": 0.75 }[time[1].slice(-1)];
  const amount = part
    ? Number(time[1].slice(0, -1)) + part
    : Number(time[1].replace(",", "."));
  const unit = time[2].toLowerCase();
  return Math.round(amount * (unit === "min" ? 60 : unit === "sek" ? 1 : 3600));
}
function portions(r, n = r.portions) {
  if (r.unit === "Stück") return n + " Stück";
  if (r.unit === "Schüssel") return n === 1 ? "1 Schüssel" : n + " Schüsseln";
  if (r.tile === 20 && n === 4) return "4–6 Portionen";
  return n === 1 ? "1 Portion" : n + " Portionen";
}
function drawRecipe(recipes, previous, random = Math.random) {
  const others = recipes.filter((r) => r.id !== previous);
  return others.length
    ? others[Math.floor(random() * others.length)]
    : recipes[0];
}
function clockText(seconds) {
  const value = Math.max(0, Math.ceil(seconds));
  const parts = [Math.floor(value / 60) % 60, value % 60];
  if (value >= 3600) parts.unshift(Math.floor(value / 3600));
  return parts.map((s) => String(s).padStart(2, "0")).join(":");
}
function remaining(t, now = Date.now()) {
  return Math.max(0, t.end == null ? t.left : Math.ceil((t.end - now) / 1000));
}
// Umbenannte Rezepte der Sammlung: alter Titel → neuer Titel, solange
// der gespeicherte Titel nicht von Hand geändert wurde.
const renamed = {
  "kueche-34": ["Blumenburger für jeden Tag", "Cheeseburger"],
  "kueche-3": ["Chicken Korma mit Kokoscreme", "Nordindisches Chicken Korma"],
  "kueche-9": ["Chicken Korma mit Kokosmilch", "Südindisches Chicken Kurma"],
};
// Sprachlich korrigierte Schritte der Sammlung: alter Text → neuer Text,
// solange der gespeicherte Schritt nicht von Hand geändert wurde.
const reworded = {
  "kueche-9": [
    [
      "Das 800 g Hähnchen in mundgerechte Stücke schneiden. Mit 150 g Naturjoghurt, 1 TL Salz, ½ TL Kurkuma, 1 EL Zitronensaft und 1 EL Ingwer-Knoblauch-Paste vermengen. Mindestens 30 Minuten, besser 2–4 Stunden, im Kühlschrank marinieren.",
      "Die 800 g Hähnchen in mundgerechte Stücke schneiden. Mit 150 g Naturjoghurt, 1 TL Salz, ½ TL Kurkuma, 1 EL Zitronensaft und 1 EL Ingwer-Knoblauch-Paste vermengen. Mindestens 30 Minuten, besser 2–4 Stunden, im Kühlschrank marinieren.",
    ],
  ],
};
// Bei geänderten Zutaten oder Schritten entfernt der Editor Gruppen bzw.
// Stationen. Diese persönlichen Varianten und laufende Kochvorgänge behalten.
function mergeBurgerRecipes(saved, base) {
  const burger = saved.recipes.find((r) => r.id === "kueche-34");
  if (burger?.photo === "assets/blumenburger.jpg")
    burger.photo = "assets/cheeseburger.png";
  if (burger?.notes?.startsWith("Alltagsvariante nach dem Blumenburger"))
    burger.notes = base.find((r) => r.id === burger.id)?.notes ?? "";
  const old = saved.recipes.find((r) => r.id === "kueche-35");
  if (
    old?.title !== "Blumenburger nach Heston Blumenthal" ||
    old.category !== "Hauptgerichte" || old.level !== "Anspruchsvoll" ||
    old.minutes !== 1800 || old.portions !== 4 ||
    old.photo !== "assets/blumenburger.jpg" ||
    !old.groups?.[0] || !old.stations ||
    saved.sessions?.[old.id]?.started ||
    saved.timers?.some((t) => t.recipe === old.id)
  ) return;
  if (burger && old.favorite) burger.favorite = true;
  saved.recipes = saved.recipes.filter((r) => r !== old);
  if (saved.sessions) delete saved.sessions[old.id];
  if (saved.current === old.id)
    saved.current = burger?.id ?? saved.recipes[0]?.id;
}

// Erst nach dem Ende eines laufenden Kochvorgangs auf die neuen Schritte wechseln.
function updateBolognese(saved, base) {
  const old = saved.recipes.find((r) => r.id === "kueche-26");
  if (
    old?.tile !== 25 || old.groups?.[19] !== "Für die Pasta" ||
    !old.stations || old.portions !== 4 ||
    saved.sessions?.[old.id]?.started ||
    saved.timers?.some((t) => t.recipe === old.id)
  ) return;
  const recipe = base.find((r) => r.id === old.id);
  if (!recipe?.photo) return;
  for (const key of ["ingredients", "groups", "steps", "stations"])
    old[key] = recipe[key];
  if (old.minutes === 120) old.minutes = recipe.minutes;
  old.photo ||= recipe.photo;
  delete old.tile;
}

function migrate(saved, base) {
  // Fehlende ältere Rezepte können absichtlich gelöscht worden sein.
  // Stand 4 ändert die Rubriken, ohne ein neues Rezept hinzuzufügen.
  const revision = Math.max(4, ...base.map((r) => r.addedIn ?? 1));
  if (saved?.version === 2) {
    const previous = saved.collectionRevision ?? 1;
    if (previous < revision) {
      const existing = new Set(saved.recipes.map((r) => r.id));
      for (const r of base) {
        if (r.addedIn > previous && !existing.has(r.id))
          saved.recipes.push({ ...r, favorite: false });
      }
      if (previous < 4) {
        for (const r of saved.recipes) {
          if (r.id === "kueche-17" && r.category === "Salate")
            r.category = "Zwischengang";
          if (r.id === "kueche-36") {
            if (r.category === "Hauptgerichte") r.category = "Zwischengang";
            if (r.notes?.startsWith("Vier kleine Zwischengänge à 60 g nach Jan Hartwig."))
              r.notes = "";
          }
        }
      }
      saved.collectionRevision = revision;
    }
    mergeBurgerRecipes(saved, base);
    updateBolognese(saved, base);
    for (const r of saved.recipes) {
      const [old, title] = renamed[r.id] || [];
      if (old && r.title === old) r.title = title;
      for (const [before, after] of reworded[r.id] || [])
        r.steps = r.steps?.map((step) => (step === before ? after : step));
    }
    return saved;
  }
  // Retain personal records and shopping items. Keep legacy examples out of the new collection.
  const own = saved?.recipes.filter((r) => !r.id.startsWith("demo-")) || [];
  return {
    version: 2,
    collectionRevision: revision,
    recipes: [...own, ...base.map((r) => ({ ...r, favorite: false }))],
    items: saved?.items || [],
    mealsOnly: true,
    current: base[0]?.id,
    sessions: {},
    timers: [],
    cooking: false,
  };
}
function activeRecipe() {
  return data.recipes.find((r) => r.id === data.current) || data.recipes[0];
}
function progressOf(recipe) {
  return (data.sessions[recipe.id] ??= {
    phase: 0,
    done: [],
    servings: recipe.portions,
    started: false,
  });
}
function stationRows(r) {
  return stationsFor(r).map((phase, i) => ({
    ...phase,
    tasks: phase.tasks.map((t, j) => ({
      ...t,
      key: i + "-" + j,
      body: t.text ?? r.steps[t.step],
    })),
  }));
}

function sprite(tile, isIngredient = false) {
  const size = isIngredient ? 4 : 3;
  const url = isIngredient ? "zutaten" : "teller-" + Math.floor(tile / 9);
  return `<span aria-hidden="true" class="dish" style="background-image:url(assets/${url}.webp);background-size:${size * 100}%;background-position:${((tile % size) * 100) / (size - 1)}% ${((Math.floor(tile / size) % size) * 100) / (size - 1)}%"></span>`;
}
function stepPicture(r, t) {
  if (r.tile === 0 && t.step === 0) return sprite(33);
  if (r.tile === 0 && t.step === 1) return sprite(34);
  if (r.tile === 0 && t.step === 6) return sprite(35);
  const pictures = [
    /wasser (aufsetzen|erhitzen|aufkochen)|wasserbad|fond erwärmen/i,
    /zwiebel|knoblauch/i,
    /spaghetti|nudel|pasta /i,
    /parmesan|pecorino/i,
    /butter/i,
    /eier|eigelb|eischnee/i,
    /mehl|kneten|knetteig/i,
    /schokolade|kakao/i,
    /^öl|olivenöl/i,
    /gurke/i,
    /gewürze|curry/i,
    /sahne/i,
    /reis|risotto/i,
    /zitrone/i,
    /kartoffel/i,
    /spargel/i,
  ];
  const idx = pictures.findIndex((re) => re.test(t.title));
  if (idx >= 0) return sprite(idx, true);
  if (/tomaten/i.test(t.title) && r.tile !== 12) return sprite(34);
  if (/petersilie/i.test(t.title)) return sprite(35);
  if (/anrichten|servieren|garnieren|einschenken/i.test(t.title))
    return photo(r);
  const symbol = /ofen|backen/i.test(t.title)
    ? "oven"
    : t.seconds
      ? "timer"
      : /schneiden|würfel|schälen/i.test(t.title)
        ? "carrot"
        : /rühren|mischen|unterheben/i.test(t.title)
          ? "salad"
          : "cooking-pot";
  return `<span class="step-icon">${icon(symbol)}</span>`;
}
let expanded = null;
function ingredientList(r, n) {
  return r.ingredients
    .map(
      (line, i) =>
        `${r.groups?.[i] ? `<li class="group">${escapeHtml(r.groups[i])}</li>` : ""}<li>${escapeHtml(scaleIngredient(line, r.portions, n))}</li>`,
    )
    .join("");
}
function preheatInfo(rows, progress) {
  const task = rows
    .flatMap((row) => row.tasks)
    .find((t) => /vorheizen/i.test(t.body) && /ofen/i.test(t.body));
  const target = task?.body.match(/\d+\s*°C/)?.[0];
  if (!target || !progress.done.includes(task.key) || progress.hot) return "";
  return `<div class="heat">${icon("oven")}<span>Ofen heizt vor <strong>${target}</strong></span><button data-action="hot">Ofen ist heiß ${icon("check")}</button></div>`;
}
function renderKitchen() {
  const r = activeRecipe();
  const home = $("#home"),
    guide = $("#guide");
  $("#kitchen").classList.toggle("running", data.cooking);
  guide.hidden = !r;
  if (!r) {
    home.innerHTML =
      empty(
        "book-open",
        "Heute kochen",
        "Füge ein eigenes Rezept hinzu.",
        "new",
        "Neues Rezept",
      ) + '<button class="outline" data-page="shopping">Einkaufsliste</button>';
    return;
  }
  const state = progressOf(r);
  const rows = stationRows(r);
  const total = rows.flatMap((p) => p.tasks).length;
  const title = escapeHtml(r.short || r.title);
  const showDetails = `data-action="detail" data-id="${r.id}"`;
  home.innerHTML = `
    <div class="home-head"><h1><button class="to-start" data-page="start" aria-label="Zur Startseite" title="Zur Startseite">${icon("arrow-left")}</button>Heute kochen</h1>
      <div class="shortcuts">
       <button data-page="shopping" aria-label="Einkaufsliste" title="Einkaufsliste">${icon("shopping-basket")}${data.items.some((it) => !it.done) ? "<b></b>" : ""}</button>
       <button data-action="new" aria-label="Neues Rezept" title="Neues Rezept">${icon("plus")}</button>
      </div>
    </div>
    <button class="hero-photo" ${showDetails} aria-label="Rezept ansehen">${photo(r)}</button>
    <button class="hero-name" ${showDetails}>${title}</button>
    <div class="facts">${escapeHtml(r.timeLabel || duration(r.minutes))}<span>•</span>${portions(r, state.servings)}</div>
    <button class="primary cook" data-action="cook">${state.started ? "Weiterkochen" : "Kochen starten"}</button>
    <div class="lucky"><button class="random" data-action="shuffle" ${data.recipes.length < 2 ? "disabled" : ""}>${icon("shuffle")}Anderes Rezept auslosen</button>
    <button class="draw-options-btn" data-action="drawOptions" aria-label="Zufallsauswahl filtern" aria-pressed="${!!data.mealsOnly}" title="Zufallsauswahl filtern">${icon("sliders-horizontal")}</button></div>
    <button class="library" data-page="recipes">Meine Rezepte <span>${data.recipes.length}${icon("next")}</span></button>`;
  if (data.cooking) {
    home.innerHTML = `<div class="home-head"><button class="back" data-action="home">${icon("arrow-left")}Heute kochen</button>
    <button class="iconBtn" ${showDetails} aria-label="Zum Rezept">${icon("book-open")}</button></div>
    <div class="cooking-hero">${photo(r)}<strong>${title}</strong></div>
    <div class="section"><h2>Zutaten</h2><button class="portion-link" ${showDetails}>${portions(r, state.servings)}${icon("pencil")}</button></div>
    <ul class="ingredient-list">${ingredientList(r, state.servings)}</ul>`;
  }
  const p = rows[state.phase];
  const allDone = state.done.length === total;
  const next = rows[state.phase + 1];
  const taskHtml = p.tasks
    .map((task) => {
      const checked = state.done.includes(task.key);
      const open = expanded === task.key;
      const timer = data.timers.find(
        (t) => t.recipe === r.id && t.key === task.key,
      );
      const timerButton = task.seconds
        ? `<button class="startTimer" data-action="timer" data-key="${task.key}" ${timer ? "disabled" : ""}>${icon("timer")}${timer ? "Timer aktiv" : clockText(task.seconds) + " starten"}</button>`
        : "";
      return `<div class="task ${checked ? "checked" : ""} ${open ? "expanded" : ""}">
      <div class="task-line">
        <button data-action="expand" data-key="${task.key}" aria-expanded="${open}">${stepPicture(r, task)}
          <span>${escapeHtml(task.title)}${task.seconds ? `<small>${icon("timer")}${clockText(task.seconds)}</small>` : ""}</span>${icon("chevron-down")}</button>
        <button class="tick" data-action="tick" data-key="${task.key}" role="checkbox" aria-label="${escapeHtml(task.title)} erledigt" aria-checked="${checked}"><span>${checked ? icon("check") : ""}</span></button>
      </div>
      ${open ? `<div class="instruction">${highlightIngredients(task.body, r.ingredients, escapeHtml)}${timerButton}</div>` : ""}
    </div>`;
    })
    .join("");
  guide.innerHTML = `<div class="guide-head">
    <button class="mobile-back" aria-label="Zurück zur Küche" data-action="home">${icon("arrow-left")}</button>
    <${data.cooking ? "h1" : "div"} class="guide-heading"><button class="guide-title" ${showDetails}>${title}</button></${data.cooking ? "h1" : "div"}>
    <button class="ingredients-link" ${showDetails}>${icon("list")}Zutaten</button>
    ${state.started ? `<button class="iconBtn" data-action="restart" aria-label="Fortschritt zurücksetzen" title="Fortschritt zurücksetzen">${icon("reset")}</button>` : ""}
    </div>
    <div class="segments">${rows.map((row, i) => `<button data-action="phase" data-index="${i}" aria-pressed="${i === state.phase}">${escapeHtml(row.name)}</button>`).join("")}</div>
    <div class="section"><h2>${escapeHtml(p.name)}</h2><span class="counter">${state.done.length} von ${total}</span></div>
    ${p.tip ? `<div class="hint">${icon(/ofen|°C/i.test(p.tip) ? "oven" : "clock")}<span>${escapeHtml(p.tip)}</span></div>` : ""}
    ${preheatInfo(rows, state)}
    ${state.servings !== r.portions ? `<p class="scaled">Zutaten für ${portions(r, state.servings)}. Im Originaltext stehen die Mengen für ${portions(r)}.</p>` : ""}
    <div class="tasks">${taskHtml}</div>
    <button class="primary advance" data-action="nextPhase">${allDone ? "Kochen abschließen" : next ? "Weiter · " + escapeHtml(next.name) : "Offene Schritte ansehen"}${icon(allDone ? "check" : "arrow")}</button>`;
}
function showTask(r, key) {
  const progress = progressOf(r);
  progress.phase = Number(key.split("-")[0]);
  expanded = key;
}
function firstOpen(r) {
  return stationRows(r)
    .flatMap((p) => p.tasks)
    .find((t) => !progressOf(r).done.includes(t.key));
}
async function cookRecipe(r, servings) {
  const progress = progressOf(r);
  if (servings) progress.servings = servings;
  data.current = r.id;
  data.cooking = progress.started = true;
  const first = firstOpen(r);
  if (first) showTask(r, first.key);
  await save();
  if (modal.open) modal.close();
  navigate("kitchen");
}
async function kitchenAction(button) {
  const { action, key, index } = button.dataset;
  const r = activeRecipe();
  if (!r) return;
  const progress = progressOf(r),
    phases = stationRows(r);
  const phase = phases[progress.phase];
  switch (action) {
    case "cook":
      return cookRecipe(r);
    case "startRecipe":
      return cookRecipe(selected, count);
    case "home":
      data.cooking = false;
      expanded = null;
      break;
    case "drawOptions": {
      openModal(
        "filter",
        `<h2 id="modalTitle">Was soll in die Auswahl?</h2>
      <div class="draw-options"><button data-action="scope" data-index="meals" class="${data.mealsOnly ? "primary" : "outline"}">Pasta, Hauptgerichte, Zwischengänge, Suppen und Salate</button>
      <button data-action="scope" data-index="all" class="${data.mealsOnly ? "outline" : "primary"}">Alle meine Rezepte</button></div>`,
      );
      return;
    }
    case "scope":
      data.mealsOnly = index === "meals";
      modal.close();
      break;
    case "shuffle": {
      if (index === "favorites") {
        const favs = data.recipes.filter((f) => f.favorite);
        if (!favs.some((f) => f.id !== r.id)) {
          notify(
            favs.length
              ? "Das ist schon dein einziger Favorit. Markiere weitere Gerichte mit dem Herz."
              : "Noch keine Favoriten. Markiere Gerichte mit dem Herz, dann losen wir daraus.",
          );
          return;
        }
        data.current = drawRecipe(favs, r.id).id;
        expanded = null;
        break;
      }
      const meals = data.recipes.filter((r) =>
        ["Pasta", "Hauptgerichte", "Zwischengang", "Salate", "Suppen"].includes(r.category),
      );
      if (data.mealsOnly && !meals.some((m) => m.id !== r.id)) {
        notify(
          "Kein weiteres Gericht. Über das Filtersymbol kannst du alle Rezepte wählen.",
        );
        return;
      }
      const next = drawRecipe(data.mealsOnly ? meals : data.recipes, r.id);
      data.current = next.id;
      expanded = null;
      break;
    }
    case "expand":
      expanded = expanded === key ? null : key;
      renderKitchen();
      document
        .querySelector('[data-action="expand"][data-key="' + key + '"]')
        ?.focus({ preventScroll: true });
      return;
    case "hot":
      progress.hot = true;
      break;
    case "tick": {
      data.cooking = progress.started = true;
      const done = progress.done;
      if (/vorheizen/i.test(phase.tasks.find((t) => t.key === key).body))
        progress.hot = false;
      if (done.includes(key)) {
        done.splice(done.indexOf(key), 1);
        expanded = key;
      } else {
        done.push(key);
        expanded = phase.tasks.find((t) => !done.includes(t.key))?.key ?? null;
      }
      break;
    }
    case "phase":
      progress.phase = Number(index);
      expanded = null;
      break;
    case "nextPhase": {
      const missing = firstOpen(r);
      if (!missing) {
        data.timers = data.timers.filter((t) => t.recipe !== r.id);
        delete data.sessions[r.id];
        expanded = null;
        data.cooking = false;
        notify("Guten Appetit! Alle Schritte erledigt.");
      } else {
        data.cooking = progress.started = true;
        const upcoming = phases[progress.phase + 1]?.tasks.find(
          (t) => !progress.done.includes(t.key),
        );
        showTask(r, upcoming?.key || missing.key);
        if (!upcoming) notify("Hier ist noch ein Schritt offen.");
      }
      break;
    }
    case "restart":
      return confirmAction(
        "Schritte und Timer dieses Rezepts zurücksetzen?",
        "Zurücksetzen",
        async () => {
          delete data.sessions[r.id];
          data.cooking = false;
          expanded = null;
          data.timers = data.timers.filter((t) => t.recipe !== r.id);
          await save();
          render();
          window.scrollTo(0, 0);
        },
      );
    case "timer": {
      const task = phase.tasks.find((t) => t.key === key);
      if (data.timers.some((t) => t.recipe === r.id && t.key === key)) return;
      data.cooking = progress.started = true;
      startChime();
      data.timers.push({
        id: crypto.randomUUID(),
        recipe: r.id,
        key,
        label: task.title,
        end: Date.now() + task.seconds * 1000,
      });
      break;
    }
    case "timerToggle":
    case "timerClose":
    case "timerJump": {
      const i = data.timers.findIndex((t) => t.id === button.dataset.timer);
      if (i < 0) return;
      const t = data.timers[i];
      if (action === "timerJump") {
        data.current = t.recipe;
        showTask(activeRecipe(), t.key);
        data.cooking = true;
        enter("kitchen");
      } else if (action === "timerClose") data.timers.splice(i, 1);
      else if (t.end == null) t.end = Date.now() + t.left * 1000;
      else {
        t.left = remaining(t);
        t.end = null;
      }
      break;
    }
    default:
      return;
  }
  await save();
  render();
  if (["phase", "nextPhase", "cook", "home", "timerJump"].includes(action))
    window.scrollTo(0, 0);
  if (action === "tick")
    document
      .querySelector('[data-action="tick"][data-key="' + key + '"]')
      ?.focus({ preventScroll: true });
  if (expanded && ["tick", "timerJump", "nextPhase"].includes(action)) {
    const row = $(".expanded");
    if (row && row.getBoundingClientRect().bottom > innerHeight - 100)
      row.scrollIntoView({ block: "center" });
  }
}
let audioContext;
function startChime() {
  try {
    audioContext ??= new AudioContext();
    audioContext.resume().catch(() => {});
  } catch {}
}
function chime() {
  if (!audioContext) return;
  const ctx = audioContext;
  ctx.resume().catch(() => {});
  for (let i = 0; i < 3; i++) {
    const oscillator = ctx.createOscillator(),
      gain = ctx.createGain(),
      time = ctx.currentTime + i * 0.24;
    oscillator.frequency.value = i === 1 ? 880 : 660;
    gain.gain.setValueAtTime(0.13, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(time);
    oscillator.stop(time + 0.35);
  }
}
// Beim Kochen und bei laufenden Timern bleibt der Bildschirm an. Das System
// gibt die Sperre frei, sobald die Seite in den Hintergrund geht.
let wakeLock = null;
function keepAwake() {
  if (!navigator.wakeLock) return;
  const wanted =
    document.visibilityState === "visible" &&
    ((page === "kitchen" && data.cooking) ||
      data.timers.some((t) => t.end != null && remaining(t) > 0));
  if (wanted && !wakeLock) {
    const request = navigator.wakeLock.request("screen");
    wakeLock = request;
    const clear = () => {
      if (wakeLock === request) wakeLock = null;
    };
    request.then((lock) => lock.addEventListener("release", clear), clear);
  } else if (!wanted && wakeLock) {
    wakeLock.then((lock) => lock.release()).catch(() => {});
    wakeLock = null;
  }
}
function renderTimers() {
  const list = $("#timers");
  list.hidden = !data.timers.length;
  list.innerHTML = data.timers
    .map((t) => {
      const ended = remaining(t) === 0;
      const label = escapeHtml(t.label);
      return `<div class="timerRow ${ended ? "ended" : ""}">
      <button data-action="timerJump" data-timer="${t.id}">${icon("timer")}<span>${label}</span> <b role="timer">${ended ? "Fertig" : clockText(remaining(t))}</b></button>
      ${ended ? "" : `<button data-action="timerToggle" data-timer="${t.id}" aria-label="${t.end ? "Pausieren" : "Fortsetzen"}">${icon(t.end ? "pause" : "play")}</button>`}
      <button data-action="timerClose" data-timer="${t.id}" aria-label="Timer entfernen">${icon("x")}</button></div>`;
    })
    .join("");
}
function tickTimers() {
  if (!data.timers.length) return;
  let changed = false;
  data.timers.forEach((t, i) => {
    const value = remaining(t);
    if (value === 0 && !t.rang) {
      t.rang = true;
      changed = true;
      chime();
      notify(t.label + " · Timer abgelaufen");
    } else if (value > 0 && $("#timers").children[i])
      $("#timers").children[i].querySelector("b").textContent =
        clockText(value);
  });
  if (changed) {
    renderTimers();
    keepAwake();
    save();
  }
}
if (typeof module !== "undefined")
  module.exports = {
    secondsIn,
    stationsFor,
    stationRows,
    drawRecipe,
    clockText,
    remaining,
    migrate,
  };
