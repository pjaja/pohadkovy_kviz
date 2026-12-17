// Ukládání jen v tomto prohlížeči (localStorage). Když není dostupné, hra funguje dál bez pamatování.
(function (root) {
  "use strict";
  const KEY = "pohadkovy-kviz-v1";
  const empty = () => ({ rounds: 0, answered: 0, correct: 0, bestStreak: 0, byCat: {}, records: {}, wrong: [], seen: [], countries: [], perfect: 0, daily: {}, badges: [], mini: {}, cards: [], reveal: {} });
  const GAME = `${KEY}-hra`;
  const isObj = (x) => !!x && typeof x === "object" && !Array.isArray(x);
  // Z uložených dat se převezme jen to, co má správný typ; zbytek dostane výchozí hodnotu.
  const clean = (raw) => {
    const out = empty();
    if (!isObj(raw)) return out;
    for (const [k, v] of Object.entries(raw)) {
      const d = out[k];
      if (d === undefined) out[k] = v;
      else if (Array.isArray(d)) { if (Array.isArray(v)) out[k] = v; }
      else if (isObj(d)) { if (isObj(v)) out[k] = v; }
      else if (Number.isFinite(v)) out[k] = v;
    }
    return out;
  };
  let data = empty();
  try {
    const text = root.localStorage.getItem(KEY);
    if (text) {
      try { data = clean(JSON.parse(text)); }
      catch { root.localStorage.setItem(`${KEY}-poskozena`, text); } // poškozený záznam se neztratí
    }
  } catch { /* úložiště není dostupné */ }
  // Starší záznamy kartičky neznaly: odemknou se za otázky, které hráč viděl a naposledy zodpověděl správně.
  const unlock = (ids) => {
    const fresh = ids.filter((id) => !data.cards.includes(id));
    data.cards.push(...fresh);
    return fresh;
  };
  const migrate = () => {
    if (!root.Atlas || !root.QUESTIONS) return;
    const right = new Set(data.seen.filter((id) => !data.wrong.includes(id)));
    if (right.size) unlock(root.QUESTIONS.filter((q) => right.has(q.id)).flatMap(root.Atlas.cardsFor));
  };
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
        if (root.Atlas) unlock(root.Atlas.cardsFor(q));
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
    mini(id, score, total) {
      const old = data.mini[id];
      const best = !old || score / total > old.score / old.total;
      if (best) { data.mini[id] = { score, total }; save(); }
      return best && !!old;
    },
    // Jeden dohraný obrázek hry Odhal pohádku.
    reveal(item, { solved, open, score, day }) {
      const r = data.reveal;
      r.played = (r.played || 0) + 1;
      r.solved = (r.solved || 0) + (solved ? 1 : 0);
      r.points = (r.points || 0) + score;
      r.missed = (r.missed || []).filter((id) => id !== item.id);
      if (!solved) r.missed.push(item.id);
      r.history = [{ id: item.id, solved, open, score, date: day }, ...(r.history || [])].slice(0, 50);
      const fresh = solved && item.card ? unlock([item.card]) : [];
      save();
      return fresh;
    },
    revealDaily(day, result) { (data.reveal.daily ||= {})[day] ||= result; save(); },
    saveGame(g) { try { root.localStorage.setItem(GAME, JSON.stringify(g)); } catch { /* bez ukládání */ } },
    loadGame() { try { return JSON.parse(root.localStorage.getItem(GAME)); } catch { return null; } },
    clearGame() { try { root.localStorage.removeItem(GAME); } catch { /* bez ukládání */ } },
    migrate() { const before = data.cards.length; migrate(); if (data.cards.length > before) save(); },
    reset() { data = empty(); save(); this.clearGame(); },
  };
})(window);
