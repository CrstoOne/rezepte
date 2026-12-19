const categories = {
  Alle: "layout-grid",
  Frühstück: "croissant",
  Hauptgerichte: "cooking-pot",
  Salate: "salad",
  Suppen: "soup",
  Desserts: "cake-slice",
  Backen: "wheat",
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
  if (sort === "title")
    matches.sort((a, b) => a.title.localeCompare(b.title, "de"));
  if (sort === "time") matches.sort((a, b) => a.minutes - b.minutes);
  return matches;
}

const fractions = { "½": 0.5, "¼": 0.25, "¾": 0.75, "⅓": 1 / 3, "⅔": 2 / 3 };
function scaleIngredient(line, from, to) {
  if (from === to) return line;
  // Only scale a leading quantity. Leave ranges and instructions as written.
  const match = line.match(
    /^(?:(\d+)\s+)?(?:(\d+)\/(\d+)|([½¼¾⅓⅔])|(\d+(?:[.,]\d+)?))(?=\s|[a-zA-ZäöüÄÖÜ]|$)(.*)$/,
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

if (typeof module !== "undefined")
  module.exports = { scaleIngredient, selectRecipes, duration };
