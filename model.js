const categories = {
  Alle: "layout-grid",
  Getränke: "glass",
  Dips: "soup",
  Salate: "salad",
  Suppen: "soup",
  Zwischengang: "cloche",
  Pasta: "wheat",
  Hauptgerichte: "cooking-pot",
  Beilagen: "carrot",
  Desserts: "cake-slice",
  Backen: "croissant",
  Frühstück: "croissant",
};
const levels = ["Einfach", "Mittel", "Anspruchsvoll"];
function normalize(value) {
  return value
    .toLocaleLowerCase("de")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("ß", "ss");
}
function selectRecipes(recipes, options) {
  const { favorites, category, query, maxMinutes, level, sort } = options;
  const terms = normalize(query).trim().split(/\s+/);
  const matches = recipes.filter((r) => {
    if (favorites && !r.favorite) return false;
    if (category !== "Alle" && r.category !== category) return false;
    if (maxMinutes && r.minutes > maxMinutes) return false;
    if (level && r.level !== level) return false;
    const searchText = normalize(
      [r.title, r.category, ...r.ingredients].join(" "),
    );
    return terms.every((t) => searchText.includes(t));
  });
  // Eigene Rezepte zuerst, danach die Sammlung mit den jüngsten Ergänzungen vorn.
  if (sort === "new") {
    const rank = (r) => (/^kueche-/.test(r.id) ? (r.addedIn ?? 1) : 1e6);
    matches.sort((a, b) => rank(b) - rank(a));
  }
  if (sort === "title")
    matches.sort((a, b) => a.title.localeCompare(b.title, "de"));
  if (sort === "time") matches.sort((a, b) => a.minutes - b.minutes);
  return matches;
}

const fractions = { "½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3 };
function scaleIngredient(line, from, to) {
  if (from === to) return line;
  // Scale explicit alternatives and ranges without changing temperatures or sizes.
  return line
    .split(" oder ")
    .map((part) => {
      const prefix =
        part.match(
          /^(?:ca\. |bis zu |Saft von |Mark von |abgeriebene Schale von )/i,
        )?.[0] || "";
      const value = part.slice(prefix.length);
      const range = value.match(
        /^([0-9.,/½¼¾⅓⅔]+)\s*[–-]\s*([0-9.,/½¼¾⅓⅔]+)( .*)$/,
      );
      if (range)
        return (
          prefix +
          scaleOne(range[1], from, to) +
          "–" +
          scaleOne(range[2], from, to) +
          range[3]
        );
      return prefix + scaleOne(value, from, to);
    })
    .join(" oder ");
}
function scaleOne(line, from, to) {
  if (from === to) return line;
  // „1.000 g“ ist ein Tausenderpunkt, „1.250 kg“ und „0.125 l“ sind es nicht.
  line = line.replace(/^[1-9]\d{0,2}\.\d{3}(?=\s*(?:g|ml)\b)/, (n) =>
    n.replace(".", ""),
  );
  // Scale a leading quantity and keep the following text intact.
  const match = line.match(
    /^(?:(\d+)(?:\s+|(?=[½¼¾⅓⅔])))?(?:(\d+)\/(\d+)|([½¼¾⅓⅔])|(\d+(?:[.,]\d+)?))(?=\s|[a-zA-ZäöüÄÖÜ]|$)(.*)$/,
  );
  if (!match) return line;
  const [, whole, top, bottom, unicode, decimal, rest] = match;
  if (/^\s*(?:[-–]|bis\b)/.test(rest)) return line;
  const amount =
    Number(whole || 0) +
    (top
      ? top / bottom
      : unicode
        ? fractions[unicode]
        : Number(decimal.replace(",", ".")));
  if (!Number.isFinite(amount)) return line;
  const value = (amount * to) / from;
  return (
    value.toLocaleString("de-DE", {
      maximumFractionDigits: value < 0.1 ? 4 : 2,
      useGrouping: false,
    }) + rest
  );
}
function duration(minutes) {
  if (minutes < 60) return minutes + " Min.";
  return (
    Math.floor(minutes / 60) +
    " Std." +
    (minutes % 60 ? " " + (minutes % 60) + " Min." : "")
  );
}

// Highlight ingredients inside a preparation step.
// Returns escaped HTML: "3 Knoblauchzehen" → <strong>3 Knoblauchzehen</strong>.
const unitWords = new Set(
  "g kg mg ml l cl dl el tl msp pck prise prisen bund handvoll stange stangen dose dosen scheibe scheiben zehe zehen stück stücke becher päckchen packung tasse tassen glas gläser zweig zweige blatt blätter cm tropfen spritzer schuss cup cups messerspitze messerspitzen beutel briefchen rolle rollen".split(
    " ",
  ),
);
const ignoredNouns = new Set(
  "größe stücken stücke stück bedarf belieben haut saft schale mark zimmertemperatur raumtemperatur garnieren servieren backen".split(
    " ",
  ),
);
const looseWords = new Set(
  "die der den dem des das eine einen einer einem eines oder und aber wieder unter über oben etwa ca alle alles jede jeden diese diesen dabei dann danach eben".split(
    " ",
  ),
);
const numberToken =
  /^(?:ca\. )?[0-9½¼¾⅓⅔](?:[0-9½¼¾⅓⅔/]|[.,](?=[0-9])|[–-](?=[0-9½¼¾⅓⅔]))*$/;
const toolEndings =
  /(?:bad|presse|seite|topf|tuch|tuchs|schüssel|pfanne|blech|form|folie|mixer)$/;
const wordPattern = /[\p{L}][\p{L}\p{M}]*(?:-[\p{L}][\p{L}\p{M}]*)*|[0-9]+/gu;
function ingredientKeywords(ingredients) {
  const words = new Set();
  const phrases = [];
  for (const line of ingredients)
    for (let part of line.split(/ oder |\//)) {
      part = part
        .replace(/^(?:ca\.|bis zu|etwas|einige|evtl\.)\s+/i, "")
        .replace(/^(?:Saft|Mark|abgeriebene Schale|Schale) von\s+/i, "")
        .split(
          /,\s|[(;:]| (?:zum|zur|für|aus|ohne|mit|von|vom|in|im|nach|je)\s/,
        )[0];
      const phrase = (part.match(wordPattern) || []).map(normalize);
      if (phrase.length > 1) phrases.push(phrase);
      for (const word of part.match(wordPattern) || []) {
        const key = normalize(word);
        if (/^[0-9]/.test(key)) continue;
        if (
          word[0] === word[0].toLocaleLowerCase("de") ||
          unitWords.has(key) ||
          ignoredNouns.has(key)
        )
          continue;
        words.add(key);
        for (const piece of key.split("-"))
          if (piece.length > 3) words.add(piece);
      }
    }
  return { words: [...words], phrases };
}
function sameWord(token, key) {
  return matchesKey(token, key) || token === key;
}
function isIngredientWord(word, keywords) {
  if (word[0] === word[0].toLocaleLowerCase("de")) return false;
  const token = normalize(word);
  if (
    unitWords.has(token) ||
    ignoredNouns.has(token) ||
    toolEndings.test(token)
  )
    return false;
  return keywords.some((key) => matchesKey(token, key));
}
function matchesKey(token, key) {
  if (key.length <= 4)
    return (
      token === key ||
      (/^(?:e|n|en|s|es|er)$/.test(token.slice(key.length)) &&
        token.startsWith(key))
    );
  const stem = key.replace(/(?:en|e|n|s)$/, "");
  if (token.startsWith(stem)) return true;
  if (token.length >= 5 && key.startsWith(token.replace(/(?:en|e|n|s)$/, "")))
    return true;
  let shared = 0;
  while (shared < token.length && token[shared] === key[shared]) shared++;
  return shared >= 7;
}
function highlightIngredients(step, ingredients, escape) {
  const { words: keywords, phrases } = ingredientKeywords(ingredients || []);
  if (!keywords.length) return escape(step);
  const pattern =
    /(?:ca\. )?[0-9½¼¾⅓⅔](?:[0-9½¼¾⅓⅔/]|[.,](?=[0-9])|[–-](?=[0-9½¼¾⅓⅔]))*|[\p{L}][\p{L}\p{M}]*(?:-[\p{L}][\p{L}\p{M}]*)*/gu;
  const tokens = [...step.matchAll(pattern)].map((m) => ({
    text: m[0],
    start: m.index,
    end: m.index + m[0].length,
  }));
  const spans = [];
  let covered = 0;
  tokens.forEach((t, i) => {
    if (
      i < covered ||
      numberToken.test(t.text) ||
      !isIngredientWord(t.text, keywords)
    )
      return;
    let start = i;
    for (let j = i - 1; j >= 0 && i - j <= 4; j--) {
      const gap = step.slice(tokens[j].end, tokens[j + 1].start);
      if (
        gap.trim() &&
        !(gap.trim() === "." && unitWords.has(normalize(tokens[j].text)))
      )
        break;
      const word = tokens[j].text;
      if (numberToken.test(word)) {
        start = j;
        break;
      }
      const key = normalize(word);
      const adjective =
        word[0] === word[0].toLocaleLowerCase("de") &&
        /(?:e|en|er|es|em)$/.test(key) &&
        !looseWords.has(key);
      if (!unitWords.has(key) && !adjective) break;
    }
    // Only take over the leading words when they end at a number.
    if (start !== i && !numberToken.test(tokens[start].text)) start = i;
    // Continue multi-word names such as "Crème fraîche" or "Fleur de Sel".
    let end = i;
    const token = normalize(t.text);
    for (const phrase of phrases)
      phrase.forEach((word, k) => {
        if (!sameWord(token, word)) return;
        let n = 1;
        while (
          tokens[i + n] &&
          k + n < phrase.length &&
          !step.slice(tokens[i + n - 1].end, tokens[i + n].start).trim() &&
          normalize(tokens[i + n].text.replace(/^ca\. /, "")) === phrase[k + n]
        )
          n++;
        end = Math.max(end, i + n - 1);
      });
    covered = end + 1;
    const last = spans[spans.length - 1];
    if (
      last &&
      start === i &&
      !step.slice(last.end, tokens[start].start).trim()
    )
      last.end = tokens[end].end;
    else spans.push({ start: tokens[start].start, end: tokens[end].end });
  });
  let html = "";
  let at = 0;
  for (const s of spans) {
    html +=
      escape(step.slice(at, s.start)) +
      "<strong>" +
      escape(step.slice(s.start, s.end)) +
      "</strong>";
    at = s.end;
  }
  return html + escape(step.slice(at));
}

if (typeof module !== "undefined")
  module.exports = {
    categories,
    levels,
    scaleIngredient,
    selectRecipes,
    duration,
    highlightIngredients,
  };
