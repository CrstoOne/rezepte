const categories = {
  Alle: "layout-grid",
  Getränke: "glass",
  Dips: "soup",
  Salate: "salad",
  Suppen: "soup",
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
      const range = value.match(/^([0-9.,½¼¾⅓⅔]+)–([0-9.,½¼¾⅓⅔]+)( .*)$/);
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

if (typeof module !== "undefined")
  module.exports = { scaleIngredient, selectRecipes, duration };
