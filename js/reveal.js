// Minihra Odhal pohádku: obrázek zakrytý mřížkou 3×3, čím méně polí, tím víc bodů. Data jsou v js/reveal-data.js.
(function (root) {
  "use strict";
  const TILES = 9, MAX_WRONG = 3;
  const points = (open) => (open <= 2 ? 100 : open <= 4 ? 80 : open <= 6 ? 60 : open <= 8 ? 40 : 20);
  // Vybere položky kola: filtr sbírky a obtížnosti, případně jen dříve neuhodnuté.
  const select = (all, { collection = "", level = 0, ids = null } = {}) =>
    all.filter((s) => (!collection || s.t.includes(collection)) && (!level || s.level === level) && (!ids || ids.includes(s.id)));
  // Čtyři možnosti: správná a tři jiné pohádky ze hry.
  const options = (item, all, shuffle) => shuffle([item.answer, ...shuffle(all.filter((s) => s.answer !== item.answer && !(item.notWith || []).includes(s.id)).map((s) => s.answer)).slice(0, 3)]);
  const api = { TILES, MAX_WRONG, points, select, options };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Reveal = api;
})(typeof window === "object" ? window : globalThis);
