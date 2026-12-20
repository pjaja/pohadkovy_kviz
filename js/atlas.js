// Obrazovky atlasu: Prozkoumat svět, Sbírky, Postavy a předměty, Moje sbírka, Odhal pohádku.
"use strict";
const atlasSel = { region: "WORLD", country: null, level: 3, era: 0, cats: new Set() };
const backHome = () => el("div", { class: "bar" }, el("button", { class: "home", type: "button", onclick: () => showHome(true) }, "← Domů"));
const page = (title, lead, ...nodes) => {
  const head = header(title, lead);
  mount(backHome(), head, ...nodes);
  head.querySelector("h1").focus({ preventScroll: true });
};
const playList = (questions, label) => startGame(Game.pick(questions, 10, { seen: Store.data.seen }), { label, length: 10, again: () => playList(questions, label) });
const playButton = (questions, label) => el("button", { class: "secondary", type: "button", disabled: !questions.length, onclick: () => playList(questions, label) },
  questions.length ? `Hrát otázky (${questions.length})` : "Zatím bez otázek");
const inPlace = (e) => (atlasSel.region === "WORLD" || e.r === atlasSel.region || (atlasSel.region === "EU" && e.r === "CZ")) && (!atlasSel.country || e.origin.includes(atlasSel.country));
const unique = (list) => [...new Set(list.filter(Boolean))];

function cardEl(entry, { locked = false } = {}) {
  if (locked) return el("li", { class: "card locked" }, el("span", { class: "art" }, iconEl(`kind-${entry.kind}`, 64)), el("b", {}, "Neodemčená kartička"), el("small", {}, `${Atlas.KINDS[entry.kind]} · ${entry.origin}`));
  return el("li", { class: "card" }, el("button", { type: "button", onclick: () => showEntry(entry) },
    el("span", { class: "art" }, iconEl(`kind-${entry.kind}`, 64)), el("b", {}, entry.name), el("small", {}, `${Atlas.KINDS[entry.kind]} · ${entry.origin}`)));
}

function atlasPicture(entry) {
  const im = (window.ATLAS_IMG || {})[entry.id];
  if (!im) return el("p", { class: "art big-art" }, iconEl(`kind-${entry.kind}`, 128));
  return el("figure", { class: im.own ? "atlas-pic own" : "atlas-pic" },
    el("img", { src: im.img, width: im.w, height: im.h, alt: `${entry.name} – ilustrace nebo fotografie`, loading: "lazy" }),
    im.own ? el("figcaption", {}, "Ilustrace: Pohádkový kvíz.") : el("figcaption", {}, "Obrázek: ", link(im.url, `${im.work}`), `, ${im.author}, `, im.licenseUrl ? link(im.licenseUrl, im.license) : im.license, " (Wikimedia Commons)."));
}

function showEntry(entry) {
  const questions = Atlas.related(entry, Q);
  page(entry.name, `${Atlas.KINDS[entry.kind]} · ${entry.origin}`,
    el("section", { class: "panel" },
      atlasPicture(entry),
      el("p", {}, entry.text),
      el("p", { class: "fact" }, entry.fact),
      el("p", {}, `Pohádka nebo okruh: ${entry.story}`),
      entry.t.length ? el("p", {}, `Sbírky: ${entry.t.map((id) => Atlas.COLLECTIONS.find((c) => c.id === id).name).join(", ")}`) : null,
      el("p", {}, "Zdroj: ", link(entry.u, entry.un)),
      playButton(questions, entry.name)),
    el("button", { class: "primary", type: "button", onclick: showCatalog }, "Zpět na katalog"));
}

/* ---------- Prozkoumat svět ---------- */
function showExplore() {
  const info = el("section", { class: "panel", "aria-live": "polite" });
  const render = () => {
    const place = atlasSel.country || regionName(atlasSel.region);
    const questions = Game.filter(Q, atlasSel);
    const entries = Atlas.CATALOG.filter(inPlace);
    // Téma = článek, ze kterého otázka vychází (u otázek bez článku se nepočítá).
    const topics = unique(questions.map((q) => q.s || (q.un || "").split(" – ")[1])).sort((a, b) => a.localeCompare(b, "cs"));
    const traditions = unique(questions.map((q) => q.kt)).sort((a, b) => a.localeCompare(b, "cs"));
    const collections = Atlas.COLLECTIONS.map((c) => ({ c, list: questions.filter((q) => Atlas.inCollection(q, c.id)) })).filter((x) => x.list.length);
    info.replaceChildren(...[
      el("h2", {}, place),
      el("p", {}, `${questionsWord(questions.length)} · témat: ${topics.length} · kartiček: ${entries.length}`),
      playButton(questions, `Atlas: ${place}`),
      topics.length ? el("details", {}, el("summary", {}, "Pohádky a témata"), el("ul", { class: "plain" }, ...topics.map((t) => el("li", {}, t)))) : null,
      traditions.length ? el("p", {}, el("b", {}, "Kulturní tradice: "), traditions.join(", ")) : null,
      entries.length ? el("h3", {}, "Postavy, bytosti, předměty a místa") : null,
      entries.length ? el("ul", { class: "cards" }, ...entries.map((e) => cardEl(e))) : null,
      collections.length ? el("h3", {}, "Tematické sbírky odtud") : null,
      el("div", { class: "chips" }, ...collections.map(({ c, list }) => el("button", { class: "pill", type: "button", onclick: () => playList(list, `${c.name} · ${place}`) }, iconEl(`col-${c.id}`, 28), `${c.name} (${list.length})`))),
    ].filter(Boolean));
  };
  const picker = regionPicker(atlasSel, () => true, render);
  page("Prozkoumat svět", "Klepni na světadíl nebo stát a uvidíš, co se odtud vypráví.", picker, info);
  picker.place();
  render();
}

/* ---------- Sbírky ---------- */
function showCollections() {
  page("Pohádkové sbírky", "Témata napříč zeměmi. Jedna otázka může patřit do více sbírek.",
    el("ul", { class: "cards" }, ...Atlas.COLLECTIONS.map((c) => {
      const list = Q.filter((q) => Atlas.inCollection(q, c.id));
      return el("li", { class: "card" }, el("button", { type: "button", disabled: !list.length, onclick: () => playList(list, c.name) },
        el("span", { class: "art" }, iconEl(`col-${c.id}`, 64)), el("b", {}, c.name), el("small", {}, questionsWord(list.length))));
    })));
}

/* ---------- Katalog ---------- */
const catalogFilter = { text: "", kind: "", r: "", col: "" };
const fold = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
const matches = (e, f) => (!f.kind || e.kind === f.kind) && (!f.r || e.r === f.r) && (!f.col || e.t.includes(f.col))
  && (!f.text || fold(`${e.name} ${e.origin} ${e.story}`).includes(fold(f.text.trim())));
function showCatalog() {
  const list = el("ul", { class: "cards" }), count = el("p", { class: "lead", role: "status" });
  const render = () => {
    const found = Atlas.CATALOG.filter((e) => matches(e, catalogFilter));
    count.textContent = found.length ? `Nalezeno: ${found.length}` : "Nic neodpovídá. Zkus zrušit některý filtr.";
    list.replaceChildren(...found.map((e) => cardEl(e)));
  };
  const select = (label, key, entries) => el("label", { class: "field" }, label,
    el("select", { onchange: (e) => { catalogFilter[key] = e.target.value; render(); } },
      ...[["", "vše"], ...entries].map(([value, text]) => el("option", { value, selected: catalogFilter[key] === value }, text))));
  page("Postavy a předměty", "Hledej podle jména, pohádky, původu, druhu nebo sbírky.",
    el("div", { class: "searchbar" },
      el("label", { class: "field" }, "Jméno nebo pohádka", el("input", { type: "search", value: catalogFilter.text, oninput: (e) => { catalogFilter.text = e.target.value; render(); } })),
      select("Druh", "kind", Object.entries(Atlas.KINDS)),
      select("Původ", "r", Game.REGIONS.map((r) => [r.code, r.name])),
      select("Sbírka", "col", Atlas.COLLECTIONS.filter((c) => Atlas.CATALOG.some((e) => e.t.includes(c.id))).map((c) => [c.id, c.name]))),
    count, list);
  render();
}

/* ---------- Moje sbírka ---------- */
function showMyCards() {
  const have = new Set(Store.data.cards);
  const own = Atlas.CATALOG.filter((e) => have.has(e.id));
  page("Moje sbírka", `Máš ${own.length} z ${Atlas.CATALOG.length} kartiček. Přibývají za správné odpovědi a uhodnuté obrázky, nic nepropadá.`,
    el("ul", { class: "cards" }, ...own.map((e) => cardEl(e)), ...Atlas.CATALOG.filter((e) => !have.has(e.id)).map((e) => cardEl(e, { locked: true }))));
}

/* ---------- Odhal pohádku ---------- */
const revealSetup = { count: 5, level: 0, collection: "" };
const stories = () => (window.REVEAL || []);
function showRevealMenu() {
  const r = Store.data.reveal, day = today();
  const byStory = new Map(stories().map((s) => [s.id, s]));
  const info = el("p", { role: "status" });
  const found = () => Reveal.select(stories(), revealSetup);
  const start = el("button", { class: "primary", type: "button", onclick: () => startReveal(Game.shuffle(found()).slice(0, revealSetup.count)) }, "Hrát");
  const render = () => {
    const n = found().length;
    start.disabled = !n;
    info.textContent = !n ? "Pro tento výběr nejsou obrázky." : n < revealSetup.count ? `K dispozici jen ${n} obrázků.` : `K dispozici ${n} obrázků.`;
  };
  const collections = Atlas.COLLECTIONS.filter((c) => stories().some((s) => s.t.includes(c.id)));
  const missed = Reveal.select(stories(), { ids: r.missed || [] });
  const daily = () => startReveal(Game.shuffle(stories(), Game.seeded(`odhal-${day}`)).slice(0, 5), { day });
  const offline = el("button", { class: "secondary", type: "button", onclick: async () => {
    offline.disabled = true;
    try { await (await caches.open("pohadky-obrazky")).addAll(stories().map((s) => s.img)); offline.textContent = "Obrázky jsou uložené pro hraní bez připojení"; }
    catch { offline.disabled = false; offline.textContent = "Stažení se nepovedlo, zkusit znovu"; }
  } }, "Stáhnout obrázky pro hraní bez připojení");
  if (!stories().length) return page("Odhal pohádku", "Ilustrace se teprve připravují.");
  page("Odhal pohádku", "Obrázek se odkrývá po polích. Čím méně jich potřebuješ, tím víc bodů.",
    sceneBanner("games", "game-image-reveal"),
    el("section", { class: "panel" },
      el("p", {}, "Body: 1–2 pole 100 · 3–4 pole 80 · 5–6 polí 60 · 7–8 polí 40 · celý obrázek 20. Po chybném tipu nic neztrácíš, jen odkryj další pole."),
      radioGroup("Počet obrázků", "rcount", { 5: "5", 10: "10", 20: "20" }, revealSetup.count, (v) => { revealSetup.count = v; }, render),
      radioGroup("Obtížnost", "rlevel", { 0: "Všechny", 1: "Lehké", 2: "Střední", 3: "Těžké" }, revealSetup.level, (v) => { revealSetup.level = v; }, render),
      el("label", { class: "field" }, "Sbírka", el("select", { onchange: (e) => { revealSetup.collection = e.target.value; render(); } },
        el("option", { value: "" }, "všechny"), ...collections.map((c) => el("option", { value: c.id, selected: revealSetup.collection === c.id }, c.name)))),
      info, start,
      el("button", { class: "secondary", type: "button", onclick: daily }, r.daily?.[day] ? `Denní výzva: dnes ${r.daily[day]} bodů` : "Denní výzva (5 obrázků)"),
      el("button", { class: "secondary", type: "button", disabled: !missed.length, onclick: () => startReveal(Game.shuffle(missed)) }, `Zopakovat neuhodnuté (${missed.length})`),
      "caches" in window ? offline : null),
    el("section", { class: "panel" },
      el("h2", {}, "Statistiky"),
      el("p", {}, r.played ? `Obrázků: ${r.played} · uhodnuto: ${Math.round((r.solved / r.played) * 100)} % · bodů: ${r.points}` : "Zatím nehráno."),
      r.history?.length ? el("details", {}, el("summary", {}, "Historie odehraných obrázků"), el("ul", { class: "plain" }, ...r.history.map((h) =>
        el("li", {}, `${h.date} · ${byStory.get(h.id)?.answer || h.id} · ${h.solved ? `uhodnuto, ${h.score} bodů` : "neuhodnuto"} · polí: ${h.open}`)))) : null));
  render();
}

function startReveal(items, { day = null } = {}) {
  if (!items.length) return;
  let index = 0, total = 0;
  const next = () => {
    if (index >= items.length) {
      if (day) Store.revealDaily(day, total);
      announce(`Konec hry. ${total} bodů.`);
      return page(`${total} bodů`, `Z možných ${items.length * 100}.`,
        sceneBanner("games", "game-image-reveal"),
        el("button", { class: "primary", type: "button", onclick: showRevealMenu }, "Zpět na Odhal pohádku"));
    }
    playReveal(items[index++], index, items.length, total, (score) => { total += score; }, next, day);
  };
  next();
}

function playReveal(item, number, count, total, addScore, next, day) {
  let open = 0, wrong = 0, done = false;
  const score = el("span", { class: "score" }, `Body: ${total}`);
  const status = el("p", { class: "tiles-left", role: "status" });
  const feedback = el("div");
  const img = el("img", { src: item.img, alt: "Ilustrace k hádané pohádce" });
  const tiles = Array.from({ length: Reveal.TILES }, (_, i) => el("button", { class: "tile", type: "button", "aria-label": `Odkrýt pole ${i + 1}`, onclick: () => reveal(i) }));
  const grid = el("div", { class: "tiles" }, ...tiles);
  const frame = el("div", { class: "reveal-frame", style: `--ratio:${item.w / item.h}` }, img, grid);
  const random = el("button", { class: "secondary", type: "button", onclick: () => reveal(Game.shuffle(tiles.map((t, i) => (t.classList.contains("open") ? null : i)).filter((i) => i !== null))[0]) }, "Odkrýt náhodné pole");
  const restart = el("button", { class: "secondary", type: "button", onclick: () => playReveal(item, number, count, total, addScore, next, day) }, "Začít kolo znovu");
  const answers = el("div", { class: "answers", role: "group", "aria-label": "Která pohádka to je?" });
  const buttons = Reveal.options(item, stories(), Game.shuffle).map((text, i) => answerButton(i + 1, text, () => guess(text)));
  answers.append(...buttons);
  // Hádat jde až po prvním odkrytém poli a po chybném tipu až po odkrytí dalšího.
  let locked = true;
  const paint = () => {
    status.textContent = `Odkryto ${open} z ${Reveal.TILES} polí, zbývá ${Reveal.TILES - open}. ${done ? "" : !open ? "Začni prvním polem." : locked ? "Teď odkryj další pole." : `Za správný tip: ${Reveal.points(open)} bodů.`}`;
    for (const b of buttons) b.disabled = done || locked || !!b.dataset.wrong;
    random.disabled = done || open === Reveal.TILES;
  };
  function reveal(i) {
    if (done || i === undefined || tiles[i].classList.contains("open")) return;
    tiles[i].classList.add("open");
    tiles[i].disabled = true;
    open++;
    locked = false;
    paint();
  }
  function guess(text) {
    if (done || locked) return;
    if (text === item.answer) return finish(true);
    wrong++;
    const b = buttons.find((x) => x.value === text);
    b.dataset.wrong = "1";
    b.classList.add("bad");
    announce("To není ono.");
    // Po třetí chybě, nebo když už není co odkrýt, se ukáže řešení.
    if (wrong >= Reveal.MAX_WRONG || open === Reveal.TILES) return finish(false);
    locked = true;
    paint();
  }
  function finish(solved) {
    const got = solved ? Reveal.points(open) : 0, used = open;
    done = true;
    addScore(got);
    score.textContent = `Body: ${total + got}`;
    tiles.forEach((t) => { t.classList.add("open"); t.disabled = true; });
    for (const b of buttons) if (b.value === item.answer) b.classList.add("good");
    paint();
    const fresh = Store.reveal(item, { solved, open: used, score: got, day: today() });
    const verdict = solved ? `Správně! ${got} bodů.` : `Byla to pohádka ${item.answer}.`;
    announce(verdict);
    const go = el("button", { class: "primary", type: "button", onclick: next }, number >= count ? "Ukázat výsledek" : "Další obrázek →");
    const questions = Atlas.related({ find: new RegExp(item.find, "i") }, Q);
    feedback.replaceChildren(el("div", { class: `feedback ${solved ? "good" : "bad"}` },
      el("h2", {}, iconEl(solved ? "seal-correct" : "seal-incorrect", 40), el("span", { class: "sr-only" }, solved ? "Správně. " : "Špatně. "), verdict),
      el("p", {}, `Původ: ${item.origin}`),
      el("p", { class: "fact" }, item.fact),
      fresh.length ? el("p", {}, "Nová kartička v Moje sbírka!") : null,
      el("div", { class: "sources" }, el("b", {}, "Obrázek"), el("p", {}, link(item.url, item.work), ` – ${item.author}, ${item.license}`))),
      go, questions.length ? playButton(questions, item.answer) : null);
    go.focus({ preventScroll: true });
  }
  img.addEventListener("error", () => feedback.replaceChildren(el("p", { class: "noimg" }, "Obrázek se nenačetl."), el("button", { class: "secondary", type: "button", onclick: next }, "Přeskočit (nezapočítá se)")));
  mount(el("div", { class: "bar" }, el("button", { class: "home", type: "button", onclick: showRevealMenu }, "← Zpět"), el("span", { class: "count" }, `${number} z ${count}`), score),
    el("section", { class: "question reveal" }, el("h1", { class: "prompt", tabIndex: -1 }, "Která pohádka to je?"), frame, status, el("div", { class: "reveal-tools" }, random, restart), answers, feedback));
  paint();
  app.querySelector(".prompt").focus({ preventScroll: true });
}

function atlasMenu() {
  const item = (icon, title, text, onclick) => el("button", { class: "quick", type: "button", onclick },
    iconEl(icon, 44), el("span", {}, el("b", {}, title), el("small", {}, text)));
  return el("section", { class: "minis atlas-menu", "aria-label": "Atlas pohádek" }, el("h2", {}, "Atlas pohádek"),
    el("div", { class: "quicks" },
      item("atlas-explore", "Prozkoumat svět", "pohádky podle mapy", showExplore),
      item("atlas-reveal", "Odhal pohádku", "poznej obrázek po částech", showRevealMenu),
      item("atlas-collections", "Pohádkové sbírky", "draci, proměny, odvaha…", showCollections),
      item("atlas-catalog", "Postavy a předměty", "katalog s vyhledáváním", showCatalog),
      item("atlas-mycards", "Moje sbírka", `${Store.data.cards.length} z ${Atlas.CATALOG.length} kartiček`, showMyCards)));
}
