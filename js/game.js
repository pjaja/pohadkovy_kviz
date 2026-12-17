// Herní logika bez DOM – dá se testovat v Node (node tools/test-logic.js).
(function (root) {
  "use strict";
  const CATEGORIES = [
    { id: "svet", group: "knihy", label: "Pohádkový svět", hint: "autoři a příběhy" },
    { id: "cesti", group: "knihy", label: "Čeští autoři", hint: "a ilustrátoři" },
    { id: "uryvky", group: "knihy", label: "Úryvky", hint: "poznej pohádku z textu" },
    { id: "temne", group: "knihy", label: "Původní temné verze", hint: "kruté originály pohádek" },
    { id: "myty", group: "knihy", label: "Mýty a legendy světa", hint: "báje, pověsti, lidová vyprávění" },
    { id: "filmy", group: "film", label: "Filmové pohádky", hint: "české i zahraniční" },
    { id: "vecernicky", group: "film", label: "Večerníčky", hint: "postavičky na dobrou noc" },
    { id: "animace", group: "film", label: "Animované", hint: "Disney, Pixar, DreamWorks" },
    { id: "japonsko", group: "film", label: "Japonské pohádky", hint: "Ghibli, anime, Momotaró" },
    { id: "herci", group: "lide", label: "Herci a tvůrci", hint: "kdo hrál a režíroval" },
    { id: "oceneni", group: "lide", label: "Ocenění", hint: "Oscary a medaile" },
    { id: "pisne", group: "lide", label: "Písně", hint: "pohádkové melodie" },
    { id: "emoji", group: "hadanky", label: "Emoji hádanky", hint: "poznej film ze symbolů" },
    { id: "hlasky", group: "hadanky", label: "Hlášky", hint: "kdo to řekl a kde" },
    { id: "princezny", group: "hadanky", label: "Šaty princezen", hint: "poznej pohádku podle šatů" },
    { id: "zabery", group: "hadanky", label: "Záběry z pohádek", hint: "poznej pohádku z obrázku" },
    { id: "presmycky", group: "hadanky", label: "Šifry a přesmyčky", hint: "luštění a skryté postavy" },
  ];
  const GROUPS = [
    { id: "knihy", label: "Knihy a autoři" },
    { id: "film", label: "Film a seriály" },
    { id: "lide", label: "Lidé, písně a ocenění" },
    { id: "hadanky", label: "Poznávačky a hádanky" },
  ];
  const LEVELS = {
    1: ["Začátečník", "nejznámější pohádky, i pro menší děti"],
    2: ["Pokročilý", "přidá méně známé otázky"],
    3: ["Znalec", "všechny otázky včetně roků a režisérů"],
  };
  // Období = rok vydání filmu nebo seriálu po dvaceti letech.
  const ERAS = { 0: "Všechna období", 1930: "1930–1949", 1950: "1950–1969", 1970: "1970–1989", 1990: "1990–2009", 2010: "2010–2029" };
  const eraOf = (y) => (y ? Math.floor((y - 1930) / 20) * 20 + 1930 : 0);
  const WORLD = { code: "WORLD", name: "Celý svět" };
  const REGIONS = [
    { code: "EU", name: "Evropa" }, { code: "CZ", name: "Česko" }, { code: "AS", name: "Asie" }, { code: "AF", name: "Afrika" },
    { code: "NA", name: "Severní Amerika" }, { code: "SA", name: "Jižní Amerika" }, { code: "OC", name: "Austrálie a Oceánie" },
  ];
  const CONTINENT_OF = { "Dánsko": "EU", "Německo": "EU", "Francie": "EU", "Itálie": "EU", "Spojené království": "EU", "Rusko": "EU", "Polsko": "EU", "Belgie": "EU", "Slovensko": "EU", "Česko": "CZ", "Spojené státy americké": "NA", "Argentina": "SA", "Kolumbie": "SA", "Austrálie": "OC", "Japonsko": "AS", "Korea": "AS", "Čína": "AS", "Indie": "AS", "Irák": "AS", "Egypt": "AF", "Tanzanie": "AF", "Ghana": "AF", "Senegal": "AF", "Brazílie": "SA", "Uruguay": "SA", "Nový Zéland": "OC", "Jihoafrická republika": "AF", "Mexiko": "NA", "Guatemala": "NA", "Peru": "SA", "Finsko": "EU", "Etiopie": "AF", "Filipíny": "AS", "Indonésie": "AS", "Írán": "AS" };
  const LENGTHS = { 5: "5 otázek", 10: "10 otázek", 20: "20 otázek", 0: "Nekonečná" };

  const inRegion = (q, region, country) =>
    (region === "WORLD" || q.r === region || (region === "EU" && q.r === "CZ")) && (!country || q.z === country);
  // cats = Set kategorií; prázdná množina znamená „Všechno dohromady“.
  const inCats = (q, cats) => !cats || !cats.size || cats.has(q.c);
  const filter = (all, s) => all.filter((q) => q.l <= s.level && (!s.era || eraOf(q.y) === s.era) && inRegion(q, s.region, s.country) && inCats(q, s.cats));

  const shuffle = (list, rnd = Math.random) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  // Z každé skupiny „dup“ (stejná informace) zůstane v jedné hře jen jedna otázka.
  const unique = (list) => {
    const ids = new Set(), dups = new Set();
    return list.filter((q) => {
      if (ids.has(q.id) || (q.dup && dups.has(q.dup))) return false;
      ids.add(q.id);
      if (q.dup) dups.add(q.dup);
      return true;
    });
  };
  // Vybere otázky do hry: střídá obtížnosti, přednost dostávají otázky, které hráč dlouho neviděl.
  const pick = (candidates, count, { rnd = Math.random, seen = [] } = {}) => {
    const age = new Map(seen.map((id, i) => [id, i + 1])); // vyšší číslo = viděno nedávno
    const ordered = shuffle(candidates, rnd).sort((a, b) => (age.get(a.id) || 0) - (age.get(b.id) || 0));
    const queues = [1, 2, 3].map((l) => unique(ordered).filter((q) => q.l === l)).filter((x) => x.length);
    const out = [];
    let start = Math.floor(rnd() * (queues.length || 1));
    while (queues.some((x) => x.length)) {
      for (let i = 0; i < queues.length; i++) {
        const next = queues[(start + i) % queues.length].shift();
        if (next) out.push(next);
      }
      start++;
    }
    const chosen = count ? out.slice(0, count) : out;
    return shuffle(chosen, rnd);
  };
  const medal = (score, total) => {
    if (!total) return null;
    const share = score / total;
    if (score === total && total >= 5) return "perfect";
    return share >= 0.9 ? "gold" : share >= 0.7 ? "silver" : share >= 0.5 ? "bronze" : null;
  };
  const MEDALS = { perfect: "Bez jediné chyby", gold: "Zlatá medaile", silver: "Stříbrná medaile", bronze: "Bronzová medaile" };

  // Denní výzva: stejný den = stejných 10 otázek pro všechny (obtížnost 1–2).
  const seeded = (text) => {
    let h = 2166136261;
    for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    return () => {
      h = (h + 0x6d2b79f5) | 0;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  const daily = (all, day) => pick(all.filter((q) => q.l <= 2), 10, { rnd: seeded(day) });

  const api = { CATEGORIES, GROUPS, LEVELS, ERAS, eraOf, WORLD, REGIONS, CONTINENT_OF, LENGTHS, inRegion, inCats, filter, shuffle, unique, pick, medal, MEDALS, seeded, daily };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Game = api;
})(typeof window === "object" ? window : globalThis);
