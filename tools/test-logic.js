// Testy herní logiky. Spuštění: node tools/test-logic.js
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), assert = require("assert");
const G = require("../js/game.js");
const box = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../js/data.js"), "utf8"), box);
const Q = [...box.window.QUESTIONS];
let tests = 0;
const check = (name, fn) => { fn(); tests++; };
const base = { region: "WORLD", country: null, level: 3, era: 0, cats: new Set() };
check("všechno dohromady obsahuje každou otázku právě jednou", () => { const f = G.filter(Q, base); assert.strictEqual(f.length, Q.length); assert.strictEqual(new Set(f.map((q) => q.id)).size, Q.length); });
check("každý okruh má otázky", () => G.CATEGORIES.forEach((c) => assert(G.filter(Q, { ...base, cats: new Set([c.id]) }).length > 0, c.id)));
check("Evropa zahrnuje Česko", () => { const eu = G.filter(Q, { ...base, region: "EU" }); assert(eu.some((q) => q.r === "CZ") && eu.every((q) => ["EU", "CZ"].includes(q.r))); });
check("každý světadíl a stát filtruje správně", () => {
  for (const r of ["CZ", "AS", "AF", "NA", "SA", "OC"]) { const f = G.filter(Q, { ...base, region: r }); assert(f.length && f.every((q) => q.r === r), r); }
  for (const [z, r] of Object.entries(G.CONTINENT_OF)) { const f = G.filter(Q, { ...base, region: r, country: z }); assert(f.length && f.every((q) => q.z === z), z); }
});
check("obtížnost je kumulativní", () => [1, 2, 3].forEach((l) => assert(G.filter(Q, { ...base, level: l }).every((q) => q.l <= l))));
check("období", () => [1930, 1950, 1970, 1990, 2010].forEach((e) => assert(G.filter(Q, { ...base, era: e }).every((q) => G.eraOf(q.y) === e))));
check("hra má správnou délku, bez opakování a dvojic se stejnou informací", () => {
  for (let n = 0; n < 500; n++) for (const len of [5, 10, 20]) {
    const g = G.pick(Q, len);
    assert.strictEqual(g.length, len);
    assert.strictEqual(new Set(g.map((q) => q.id)).size, len);
    const d = g.map((q) => q.dup).filter(Boolean);
    assert.strictEqual(new Set(d).size, d.length);
  }
});
check("obtížnosti jsou vyvážené", () => { const g = G.pick(Q, 10); const c = [1, 2, 3].map((l) => g.filter((q) => q.l === l).length); assert(Math.min(...c) >= 3 && Math.max(...c) <= 4, c.join()); });
check("nekonečná hra projde celou zásobu", () => assert.strictEqual(G.pick(Q, 0).length, G.unique(Q).length));
check("málo otázek: vrátí jen tolik, kolik je", () => { const few = G.filter(Q, { ...base, region: "SA" }); assert.strictEqual(G.pick(few, 20).length, G.unique(few).length); });
check("prázdný výběr", () => assert.deepStrictEqual(G.pick([], 10), []));
check("dříve neviděné otázky mají přednost", () => { const few = Q.slice(0, 20).map((q) => ({ ...q, l: 1, dup: undefined })); const seen = few.slice(0, 10).map((q) => q.id); assert(G.pick(few, 10, { seen }).every((q) => !seen.includes(q.id))); });
check("medaile", () => { assert.deepStrictEqual([[10, 10], [9, 10], [7, 10], [5, 10], [4, 10], [0, 0], [3, 3]].map(([s, t]) => G.medal(s, t)), ["perfect", "gold", "silver", "bronze", null, null, "gold"]); });
check("denní výzva je v jeden den stejná a jiný den jiná", () => { const ids = (d) => G.daily(Q, d).map((q) => q.id).join(); assert.strictEqual(ids("2026-12-16"), ids("2026-12-16")); assert.notStrictEqual(ids("2026-12-16"), ids("2026-12-17")); });
// Atlas a Odhal pohádku
const A = require("../js/atlas-data.js"), R = require("../js/reveal.js");
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../js/reveal-data.js"), "utf8"), box);
const S = [...box.window.REVEAL];
check("bodování odpovídá zadání", () => assert.deepStrictEqual([1, 2, 3, 4, 5, 6, 7, 8, 9].map(R.points), [100, 100, 80, 80, 60, 60, 40, 40, 20]));
check("sbírky: 16 a žádná prázdná", () => { assert.strictEqual(A.COLLECTIONS.length, 16); for (const c of A.COLLECTIONS) assert(Q.some((q) => A.inCollection(q, c.id)), c.id); });
check("katalog: unikátní id, zdroj a aspoň jedna související otázka", () => {
  assert.strictEqual(new Set(A.CATALOG.map((e) => e.id)).size, A.CATALOG.length);
  for (const e of A.CATALOG) { assert(e.u.startsWith("https://") && e.text && e.fact && A.KINDS[e.kind], e.id); assert(A.related(e, Q).length > 0, `bez otázky: ${e.id}`); }
});
check("obrázky hry: soubory existují a mají autora, licenci a původ", () => {
  assert.strictEqual(new Set(S.map((x) => x.id)).size, S.length);
  for (const x of S) {
    assert(fs.existsSync(path.join(__dirname, "..", x.img)), x.img);
    for (const k of ["answer", "author", "work", "url", "license", "fact", "origin", "trad", "find"]) assert(x[k], `${x.id}: ${k}`);
    assert(x.w > 0 && x.h > 0 && [1, 2, 3].includes(x.level) && Array.isArray(x.accept), x.id);
    assert(x.t.every((t) => A.COLLECTIONS.some((c) => c.id === t)), x.id);
    assert(!x.card || A.CATALOG.some((e) => e.id === x.card), x.id);
  }
});
check("čtyři různé možnosti se správnou odpovědí", () => S.forEach((x) => { const o = R.options(x, S, G.shuffle); assert.strictEqual(new Set(o).size, 4); assert(o.includes(x.answer)); }));
check("filtr obrázků", () => { if (!S.length) return; for (const level of [1, 2, 3]) assert(R.select(S, { level }).every((x) => x.level === level)); assert.strictEqual(R.select(S, { ids: [] }).length, 0); });
console.log(`Prošlo ${tests} testů.`);
