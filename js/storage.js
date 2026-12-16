// Ukládání jen v tomto prohlížeči (localStorage). Když není dostupné, hra funguje dál bez pamatování.
(function (root) {
  "use strict";
  const KEY = "pohadkovy-kviz-v1";
  const empty = () => ({ rounds: 0, answered: 0, correct: 0, bestStreak: 0, byCat: {}, records: {}, wrong: [], seen: [], countries: [], perfect: 0, daily: {}, badges: [] });
  let data = empty();
  try { data = Object.assign(empty(), JSON.parse(root.localStorage.getItem(KEY) || "{}")); } catch { /* bez uložených dat */ }
  const save = () => { try { root.localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* bez ukládání */ } };
  const inGroup = (d, group) => root.Game.CATEGORIES.filter((c) => c.group === group).reduce((n, c) => n + ((d.byCat[c.id] || {}).correct || 0), 0);
  const BADGES = [
    { id: "cz", name: "Znalec českých pohádek", how: "20 správných odpovědí z Česka", goal: 20, value: (d) => d.czech || 0 },
    { id: "svet", name: "Světoběžník", how: "správné odpovědi z 10 států", goal: 10, value: (d) => d.countries.length },
    { id: "knihy", name: "Knihomol", how: "30 správných v oblasti Knihy a autoři", goal: 30, value: (d) => inGroup(d, "knihy") },
    { id: "film", name: "Filmový fajnšmekr", how: "30 správných v oblasti Film a seriály", goal: 30, value: (d) => inGroup(d, "film") },
    { id: "detektiv", name: "Pohádkový detektiv", how: "15 správných v poznávačkách a hádankách", goal: 15, value: (d) => inGroup(d, "hadanky") },
    { id: "rada", name: "Šňůra deseti", how: "10 správných odpovědí v řadě", goal: 10, value: (d) => d.bestStreak },
    { id: "bezchyb", name: "Bez chybičky", how: "kolo aspoň o 10 otázkách bez chyby", goal: 1, value: (d) => d.perfect },
    { id: "denni", name: "Denní host", how: "3 dokončené denní výzvy", goal: 3, value: (d) => Object.keys(d.daily).length },
  ];
  root.Store = {
    BADGES,
    get data() { return data; },
    // Jedna odpověď: statistiky, seznam chyb k procvičení, naposledy viděné otázky.
    answer(q, right, streak) {
      data.answered++;
      const c = (data.byCat[q.c] ||= { answered: 0, correct: 0 });
      c.answered++;
      data.wrong = data.wrong.filter((id) => id !== q.id);
      if (right) {
        data.correct++; c.correct++;
        if (q.r === "CZ") data.czech = (data.czech || 0) + 1;
        if (q.z && !data.countries.includes(q.z)) data.countries.push(q.z);
        data.bestStreak = Math.max(data.bestStreak, streak);
      } else data.wrong.push(q.id);
      data.seen = [...data.seen.filter((id) => id !== q.id), q.id].slice(-300);
      save();
    },
    // Konec kola; vrací nově získané odznaky a zda padl osobní rekord.
    finish({ score, total, length, day, repeat }) {
      let record = false;
      if (total) {
        data.rounds++;
        if (day && !data.daily[day]) data.daily[day] = { score, total };
        if (!repeat && !day) {
          const share = score / total, old = data.records[length];
          if (!old || share > old.share || (share === old.share && score > old.score)) { data.records[length] = { share, score, total }; record = !!old; }
          if (score === total && total >= 10) data.perfect++;
        }
      }
      const fresh = BADGES.filter((b) => !data.badges.includes(b.id) && b.value(data) >= b.goal);
      data.badges.push(...fresh.map((b) => b.id));
      save();
      return { badges: fresh, record };
    },
    reset() { data = empty(); save(); },
  };
})(window);
