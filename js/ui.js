// Obrazovky: výběr, hra, výsledek, úspěchy.
"use strict";
const Q = window.QUESTIONS;
const { CATEGORIES, GROUPS, LEVELS, ERAS, REGIONS, LENGTHS, MEDALS } = Game;
const app = document.getElementById("app");
const byId = new Map(Q.map((q) => [q.id, q]));
const sel = { region: "WORLD", country: null, level: 2, era: 0, length: 10, cats: new Set() };
let game = null;

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === null || value === undefined) continue;
    if (key === "class") node.className = value;
    else if (key === "onclick") node.addEventListener("click", value);
    else if (key.includes("-")) node.setAttribute(key, value);
    else node[key] = value;
  }
  node.append(...children.flat().filter((c) => c !== null && c !== undefined && c !== false));
  return node;
}
const announce = (text) => { document.getElementById("announce").textContent = text; };
const scrollBehavior = () => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
const wiki = (title) => `https://cs.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
const imgUrl = (file) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=800`;
const imgPage = (file) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;
const safeUrl = (url) => (/^https?:\/\//i.test(url) ? url : null);
const link = (href, text) => el("a", { href: safeUrl(href), target: "_blank", rel: "noopener noreferrer" }, text);
const regionName = (code) => (code === "WORLD" ? "Celý svět" : (REGIONS.find((r) => r.code === code) || {}).name || "");
const questionsWord = (n) => `${n} ${n === 1 ? "otázka" : n >= 2 && n < 5 ? "otázky" : "otázek"}`;
const catOf = (id) => CATEGORIES.find((c) => c.id === id);
const pool = () => Game.filter(Q, sel);
const catLabel = () => (!sel.cats.size ? "Všechno dohromady" : sel.cats.size === 1 ? catOf([...sel.cats][0]).label : `${sel.cats.size} ${sel.cats.size < 5 ? "okruhy" : "okruhů"}`);
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const mount = (...nodes) => { app.replaceChildren(...nodes.filter(Boolean)); window.scrollTo(0, 0); };
const storyHero = (title, lead) => el("header", { class: "storyhero" },
  el("img", { src: "assets/art/hero/hero-storybook-world.webp", srcset: "assets/art/hero/hero-storybook-world-sm.webp 640w, assets/art/hero/hero-storybook-world.webp 1200w", sizes: "(min-width: 960px) 940px, 100vw", width: 1200, height: 675, alt: "", decoding: "async" }),
  el("div", { class: "txt" }, el("h1", { tabIndex: -1 }, title), el("p", { class: "lead" }, lead)));
const divider = () => el("img", { class: "divider", src: "assets/art/decor/ornament-divider-horizontal.webp", width: 1408, height: 176, alt: "", loading: "lazy", decoding: "async" });
const header = (title, lead) => el("header", { class: "hero" }, iconEl("slunce", 56), el("div", {}, el("h1", { tabIndex: -1 }, title), lead ? el("p", { class: "lead" }, lead) : null));

/* ---------- Domů ---------- */
function showHome(focusTitle) {
  game = null;
  const groupsBox = el("div", { class: "groups" });
  const eraBox = el("div");
  const startRows = el("div", { class: "rows" }), startInfo = el("small");
  const go = el("button", { class: "go", type: "button", onclick: () => startSelected() }, el("b", {}, "Spustit kvíz"), startInfo);
  const start = el("aside", { class: "start", "aria-label": "Vybrané nastavení kvízu" }, startRows, go);
  const row = (icon, label, value) => el("div", { class: "row" }, iconEl(icon, 26), el("span", {}, label), el("b", {}, value));
  const renderStart = () => {
    const n = Game.unique(pool()).length;
    startRows.replaceChildren(
      row("misto", "Místo", sel.country || regionName(sel.region)), row("obdobi", "Období", ERAS[sel.era]),
      row("obtiznost", "Obtížnost", LEVELS[sel.level][0]), row(sel.cats.size === 1 ? [...sel.cats][0] : "mix", "Okruh", catLabel()));
    go.disabled = n === 0;
    startInfo.textContent = !n ? "pro tento výběr nejsou otázky"
      : sel.length === 0 ? `nekonečná hra, v zásobě ${questionsWord(n)}`
      : n < sel.length ? `jen ${questionsWord(n)} místo ${sel.length}` : `${questionsWord(sel.length)} z ${n}`;
  };
  const tile = (id, label, hint, n, pressed, onclick, cls = "") => el("button", { class: `kingdom ${cls}`, type: "button", disabled: n === 0 && !pressed, onclick, "aria-pressed": String(pressed), "data-cat": id },
    iconEl(id, 64), el("span", { class: "name" }, label), el("small", {}, hint), el("small", { class: "n" }, n ? questionsWord(n) : "pro tento výběr nic"));
  const renderCats = () => {
    const base = Game.filter(Q, { ...sel, cats: null });
    const focused = document.activeElement?.dataset?.cat;
    groupsBox.replaceChildren(
      tile("mix", "Všechno dohromady", "všechny okruhy", base.length, !sel.cats.size, () => { sel.cats.clear(); render(); }, "wide"),
      ...GROUPS.map((g) => el("section", { class: "group", "aria-label": g.label }, el("h3", {}, g.label),
        el("div", { class: "kingdoms" }, ...CATEGORIES.filter((c) => c.group === g.id).map((c) =>
          tile(c.id, c.label, c.hint, base.filter((q) => q.c === c.id).length, sel.cats.has(c.id), () => {
            sel.cats.has(c.id) ? sel.cats.delete(c.id) : sel.cats.add(c.id);
            render();
          }))))));
    if (focused) groupsBox.querySelector(`[data-cat="${focused}"]`)?.focus({ preventScroll: true });
  };
  // Období bez jediné otázky (pro vybrané místo, obtížnost a okruhy) se neukazuje.
  const renderEras = () => {
    const base = Game.filter(Q, { ...sel, era: 0 });
    const shown = Object.fromEntries(Object.entries(ERAS).filter(([e]) => e === "0" || Number(e) === sel.era || base.some((q) => Game.eraOf(q.y) === Number(e))));
    const hadFocus = eraBox.contains(document.activeElement);
    eraBox.replaceChildren(radioGroup("Období (rok filmu nebo seriálu)", "era", shown, sel.era, (v) => { sel.era = v; }, render));
    if (hadFocus) eraBox.querySelector("input:checked")?.focus({ preventScroll: true });
  };
  const render = () => { renderEras(); picker.place(); renderCats(); renderStart(); };
  const picker = regionPicker(sel, (q) => q.l <= sel.level && (!sel.era || Game.eraOf(q.y) === sel.era) && Game.inCats(q, sel.cats), () => { renderEras(); renderCats(); renderStart(); });

  const wrong = Store.data.wrong.map((id) => byId.get(id)).filter(Boolean);
  const dailyDone = Store.data.daily[today()];
  const quick = (icon, title, text, onclick, disabled = false) => el("button", { class: "quick", type: "button", onclick, disabled }, iconEl(icon, 44), el("span", {}, el("b", {}, title), el("small", {}, text)));
  const saved = savedGame();
  const title = storyHero("Pohádkový kvíz", "Knížky, filmy i večerníčky. Vyber si místo, období, obtížnost a okruhy.");
  mount(
    title,
    saved ? el("button", { class: "quick resume", type: "button", onclick: () => resumeGame(saved) }, iconEl("kostka", 44),
      el("span", {}, el("b", {}, "Pokračovat v rozehrané hře"), el("small", {}, `${saved.label} · vyřízeno ${saved.index} z ${saved.questions.length}`))) : null,
    el("nav", { class: "quicks", "aria-label": "Rychlé hry" },
      quick("denni", "Denní výzva", dailyDone ? `dnes hotovo: ${dailyDone.score} z ${dailyDone.total}` : "10 otázek, každý den nové", startDaily),
      quick("kostka", "Náhodná výzva", "místo a oblast vybere los", startRandom),
      quick("chyby", "Procvičit chyby", wrong.length ? `čeká ${questionsWord(wrong.length)}` : "zatím žádné chyby", () => startGame(Game.shuffle(wrong).slice(0, 20), { label: "Procvičování chyb", repeat: true }), !wrong.length),
      quick("pohar", "Moje úspěchy", "rekordy a odznaky", showStats)),
    atlasMenu(),
    miniMenu(),
    picker,
    el("div", { class: "filters" },
      radioGroup("Úroveň obtížnosti", "level", LEVELS, sel.level, (v) => { sel.level = v; }, render, "level"),
      eraBox,
      radioGroup("Délka hry", "length", LENGTHS, sel.length, (v) => { sel.length = v; }, renderStart)),
    divider(),
    el("h2", { class: "onDark" }, "Okruhy otázek"),
    el("p", { class: "lead" }, "Můžeš zaškrtnout i několik okruhů najednou."),
    groupsBox,
    el("footer", {}, `Celkem ${Q.length} otázek. Fakta vycházejí z české Wikipedie, z anglické Wikipedie, Te Ara, z webů D. L. Ashlimana (Pittsburghská univerzita), SurLaLune Fairy Tales, BnF Fantasy a dalších uvedených zdrojů, úryvky z Wikizdrojů (volná díla). Autor a licence obrázku z Wikimedia Commons se ukážou po odpovědi; u ostatních obrázků zatím ověřeny nejsou. Mapy: vlastní ilustrace. Vzhled vychází z kvízu Poznávání přírody.`),
    start,
  );
  render();
  document.fonts?.ready.then(() => { if (start.isConnected) picker.place(); });
  if (focusTitle === true) title.querySelector("h1").focus({ preventScroll: true });
}

function radioGroup(legend, name, options, current, set, onChange, cls = "") {
  return el("fieldset", { class: "options" }, el("legend", {}, legend),
    el("div", { class: "chips" }, ...Object.entries(options).map(([value, label]) => el("label", { class: `chip ${cls}` },
      el("input", { type: "radio", name, checked: Number(value) === current, onchange: () => { set(Number(value)); onChange(); } }),
      Array.isArray(label) ? el("span", {}, el("b", {}, label[0]), el("small", {}, label[1])) : label))));
}

/* ---------- Spuštění hry ---------- */
const settingsText = () => `${catLabel()} · ${sel.country || regionName(sel.region)} · ${ERAS[sel.era]} · ${LEVELS[sel.level][0]}`;
function startSelected() {
  const questions = Game.pick(pool(), sel.length, { seen: Store.data.seen });
  if (questions.length) startGame(questions, { label: settingsText(), length: sel.length, again: startSelected, harder: true });
}
function startDaily() {
  const day = today();
  startGame(Game.daily(Q, day), { label: `Denní výzva ${new Date().toLocaleDateString("cs-CZ")}`, day, again: startDaily });
}
// Náhodná výzva: los vybere světadíl a skupinu okruhů, ve kterých je aspoň 10 otázek.
function startRandom() {
  const options = [];
  for (const r of Game.REGIONS.map((x) => x.code).concat("WORLD")) for (const g of GROUPS) {
    const cats = new Set(CATEGORIES.filter((c) => c.group === g.id).map((c) => c.id));
    const found = Game.filter(Q, { region: r, country: null, level: sel.level, era: 0, cats });
    if (Game.unique(found).length >= 10) options.push({ r, g, found });
  }
  const o = options[Math.floor(Math.random() * options.length)];
  startGame(Game.pick(o.found, 10, { seen: Store.data.seen }), { label: `Náhodná výzva: ${o.g.label} · ${regionName(o.r)} · ${LEVELS[sel.level][0]}`, again: startRandom });
}
function startGame(questions, opts) {
  game = { ...opts, questions, total: questions.length, index: 0, score: 0, streak: 0, best: 0, history: [], skipped: 0, endless: opts.length === 0 };
  saveGame(0);
  nextQuestion();
}
// Ukládá se po každé odpovědi; „answered“ = kolik otázek je už vyřízených, aby se po obnovení nic nezapočítalo dvakrát.
function saveGame(answered) {
  const { questions, history, again, ...rest } = game;
  Store.saveGame({ ...rest, index: answered, ids: questions.map((q) => q.id), history: history.map((h) => [h.q.id, h.right]),
    kind: again === startDaily ? "daily" : again === startRandom ? "random" : again === startSelected ? "std" : "other",
    sel: { ...sel, cats: [...sel.cats] } });
}
function savedGame() {
  const s = Store.loadGame();
  if (!s || !Array.isArray(s.ids) || !Array.isArray(s.history)) return null;
  const questions = s.ids.map((id) => byId.get(id));
  if (questions.includes(undefined) || s.history.some(([id]) => !byId.has(id)) || !(s.index < questions.length)) return null;
  return { ...s, questions };
}
function resumeGame(s) {
  const { ids, kind, sel: saved, history, questions, ...rest } = s;
  if (saved) Object.assign(sel, saved, { cats: new Set(saved.cats) });
  game = { ...rest, questions, total: questions.length, history: history.map(([id, right]) => ({ q: byId.get(id), right })),
    again: { daily: startDaily, random: startRandom, std: startSelected }[kind] };
  nextQuestion();
}

/* ---------- Otázka ---------- */
function bar() {
  const done = game.index;
  return el("div", { class: "bar" },
    el("button", { class: "home", type: "button", onclick: () => showHome(true) }, "← Domů"),
    el("div", { class: "progress", role: "progressbar", "aria-label": "Postup ve hře", "aria-valuemin": 0, "aria-valuemax": game.total, "aria-valuenow": done },
      el("i", { style: `width:${(done / game.total) * 100}%` })),
    el("span", { class: "count" }, game.endless ? `${done}.` : `${done} z ${game.total}`),
    el("span", { class: "score" }, `Body: ${game.score}`),
    el("span", { class: "streak", hidden: game.streak < 2 }, `Šňůra: ${game.streak}`));
}

function nextQuestion() {
  if (game.index >= game.total) return showResult();
  const q = game.questions[game.index];
  game.index++;
  const shownAt = performance.now();
  const hasPic = !!(q.pic || q.img);
  const card = el("section", { class: hasPic ? "question has-pic" : "question" });
  const answers = el("div", { class: "answers", role: "group", "aria-label": "Možné odpovědi" });
  const buttons = Game.shuffle([q.a, ...q.w]).map((text, i) => {
    const b = el("button", { class: "answer", type: "button", value: text, onclick: (e) => answer(q, text, buttons, card, shownAt, e) },
      el("span", { class: "key", "aria-hidden": "true" }, String(i + 1)), el("span", { class: "text" }, text));
    return b;
  });
  answers.append(...buttons);
  const cat = catOf(q.c);
  const title = el("h1", { class: "prompt", tabIndex: -1 }, game.endless ? `Otázka ${game.index}` : `Otázka ${game.index} z ${game.total}`);
  const emoji = q.c === "emoji";
  card.append(...[title,
    el("div", { class: "tags" }, el("span", { class: "tag" }, iconEl(cat.id, 24), cat.label), el("span", { class: "tag" }, q.z || q.o || regionName(q.r)), el("span", { class: "tag" }, LEVELS[q.l][0])),
    emoji
      ? el("div", { class: "statement" }, "Který film nebo seriál je zašifrovaný v emoji?", el("span", { class: "emojis", role: "img", "aria-label": `Hádanka: ${q.q}` }, q.q))
      : el("p", { class: "statement" }, q.q),
    q.x ? el("blockquote", { class: "excerpt" }, `„${q.x}“`) : null,
    hasPic ? picture(q, card, buttons) : null,
    answers].filter(Boolean));
  mount(bar(), card);
  title.focus({ preventScroll: true });
}

// Vlastní obrázky (pic) jsou součást zadání: bez nich nejde hrát poctivě, proto lze zkusit znovu nebo otázku přeskočit.
// Obrázky z Commons (img) jen doplňují: otázka jde zodpovědět i bez nich.
function picture(q, card, buttons) {
  const box = el("figure", { class: "single" });
  const load = () => {
    const img = el("img", { class: q.pic && q.pic.startsWith("obrazky/vyrez/") ? "cutout" : null, alt: q.pic ? window.PICS[q.pic] || "Obrázek k otázce" : "Ilustrační fotografie k otázce", decoding: "async" });
    img.addEventListener("error", () => {
      card.dataset.noimg = "1";
      if (!q.pic) return box.replaceChildren(el("p", { class: "noimg" }, "Obrázek se nenačetl. Otázku jde zodpovědět i bez něj."));
      if (card.dataset.done) return;
      buttons.forEach((b) => (b.disabled = true));
      box.replaceChildren(el("p", { class: "noimg" }, "Obrázek se nenačetl a bez něj otázka nedává smysl."),
        el("button", { class: "secondary", type: "button", onclick: () => { buttons.forEach((b) => (b.disabled = false)); delete card.dataset.noimg; load(); } }, "Zkusit znovu"),
        el("button", { class: "secondary", type: "button", onclick: skip }, "Přeskočit (nezapočítá se)"));
    });
    img.src = q.pic || imgUrl(q.img);
    box.replaceChildren(img);
  };
  load();
  return box;
}
function skip() {
  game.skipped++;
  game.questions.splice(game.index - 1, 1);
  game.index--;
  game.total--;
  if (!game.total) { Store.clearGame(); return showHome(true); }
  saveGame(game.index);
  nextQuestion();
}

function answer(q, chosen, buttons, card, shownAt, e) {
  // Jedna odpověď na otázku hlídá dataset.done. Myš a dotyk navíc: druhý klik z dvojkliku na „Další otázka“ nesmí odpovědět.
  if (card.dataset.done || (e && e.detail && (e.detail > 1 || performance.now() - shownAt < 350))) return;
  card.dataset.done = "1";
  const right = chosen === q.a;
  if (right) game.score++;
  game.streak = right ? game.streak + 1 : 0;
  game.best = Math.max(game.best, game.streak);
  game.history.push({ q, right });
  Store.answer(q, right, game.streak);
  saveGame(game.index);
  for (const b of buttons) {
    const correct = b.value === q.a;
    b.disabled = true;
    b.classList.add(correct ? "good" : b.value === chosen ? "bad" : "dim");
    if (correct || b.value === chosen) b.append(el("span", { class: "mark" }, correct ? "✓ správná" : "✗ tvoje volba"));
  }
  const verdict = right ? "Správně!" : `Tentokrát ne. Správně je: ${q.a}`;
  announce(verdict);
  const credit = q.img && !card.dataset.noimg && window.IMAGES[q.img];
  const last = game.index >= game.total;
  const next = el("button", { class: "primary", type: "button", onclick: nextQuestion }, last ? "Ukázat výsledek" : "Další otázka →");
  const sources = [
    q.u ? el("li", {}, link(q.u, q.un || q.u)) : null,
    q.s ? el("li", {}, link(wiki(q.s), `Wikipedie – ${q.s}`)) : null,
    q.src ? el("li", {}, "Úryvek: ", link(`https://cs.wikisource.org/wiki/${encodeURIComponent(q.src.replace(/ /g, "_")).replace(/%2F/g, "/")}`, `Wikizdroje – ${q.src}`)) : null,
    credit ? el("li", {}, "Obrázek: ", link(imgPage(q.img), `Wikimedia Commons – ${credit[0]}, ${credit[1]}`)) : null,
    q.u2 ? el("li", {}, link(q.u2, q.un2 || q.u2)) : null,
    q.pic ? el("li", {}, "Obrázek: autor a licence zatím nejsou ověřeny.") : null,
  ].filter(Boolean);
  card.append(...[el("div", { class: `feedback ${right ? "good" : "bad"}` },
    el("h2", {}, iconEl(right ? "seal-correct" : "seal-incorrect", 40), el("span", { class: "sr-only" }, right ? "Správně. " : "Špatně. "), verdict),
    q.f ? el("p", { class: "fact" }, q.f) : null,
    q.y ? el("p", { class: "year" }, `Rok filmu nebo seriálu: ${q.y}`) : null,
    sources.length ? el("div", { class: "sources" }, el("b", {}, "Zdroje"), el("ul", {}, ...sources)) : null),
    next,
    game.endless && !last ? el("button", { class: "secondary", type: "button", onclick: showResult }, "Ukončit a ukázat výsledek") : null].filter(Boolean));
  app.querySelector(".bar").replaceWith(bar());
  next.focus({ preventScroll: true });
  next.scrollIntoView({ behavior: scrollBehavior(), block: "nearest" });
}

// Klávesy 1–4 vybírají odpověď (Enter funguje na zaměřeném tlačítku sám).
document.addEventListener("keydown", (e) => {
  if (!app.querySelector(".question") || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  const b = app.querySelectorAll(".question .answer")[Number(e.key) - 1];
  if (b && !b.disabled) b.click();
});

/* ---------- Výsledek ---------- */
function sceneBanner(group, name, w = 640, h = 360) {
  return el("img", { class: "result-banner", src: `assets/art/${group}/${name}-sm.webp`, srcset: `assets/art/${group}/${name}-sm.webp ${w}w, assets/art/${group}/${name}.webp 1200w`, sizes: "(max-width: 700px) 100vw, 640px", width: w, height: h, style: `aspect-ratio:${w} / ${h}`, alt: "", decoding: "async" });
}
function resultBanner(share, day) {
  if (day) return sceneBanner("games", "game-daily-challenge", 640, 480);
  return sceneBanner("results", share >= 0.5 ? "result-achievement" : "result-return-to-game");
}
function medalEl(kind) {
  return el("div", { class: `medal ${kind}` }, iconEl(`medal-${kind}`, 120), el("b", {}, MEDALS[kind]));
}
function showResult() {
  if (!game) return;
  const { history } = game;
  const total = history.length;
  const share = total ? game.score / total : 0;
  const percent = Math.round(share * 100);
  const kind = Game.medal(game.score, total);
  const words = share === 1 ? "Pohádky znáš dokonale!" : share >= 0.9 ? "Pohádky znáš opravdu výborně!" : share >= 0.7 ? "Skvělá práce!" : share >= 0.5 ? "Dobrý základ, příště přidej!" : "Nevzdávej to, příště to bude lepší!";
  const missed = history.filter((h) => !h.right).map((h) => h.q);
  const { badges, record } = Store.finish({ score: game.score, total, length: game.length, day: game.day, repeat: game.repeat });
  const g = game;
  game = null;
  Store.clearGame();
  announce(`Konec kola. ${g.score} z ${total}, ${percent} procent. ${words}`);
  const again = g.again || (() => showHome(true));
  const btn = (cls, text, onclick) => el("button", { class: cls, type: "button", onclick }, text);
  const title = el("h1", { class: "big", tabIndex: -1 }, `${g.score} z ${total} · ${percent} %`);
  mount(el("section", { class: "result" },
    kind === "perfect" ? celebration() : null,
    resultBanner(share, g.day),
    kind ? medalEl(kind) : null,
    title,
    el("p", { class: "lead" }, words),
    el("p", { class: "thresholds" }, "Bronzová medaile od 50 %, stříbrná od 70 %, zlatá od 90 %, zvláštní ocenění za kolo bez chyby (aspoň 5 otázek)."),
    record ? el("p", { class: "record" }, iconEl("res-record", 36), "Nový osobní rekord!") : null,
    badges.map((b) => el("p", { class: "record" }, iconEl(`badge-${b.id}`, 36), `Nový odznak: ${b.name}`)),
    el("p", { class: "settings" }, g.label, g.best > 1 ? ` · nejdelší šňůra ${g.best}` : "", g.skipped ? ` · přeskočeno: ${g.skipped}` : ""),
    missed.length ? btn("primary", `Zopakovat chyby (${missed.length})`, () => startGame(Game.shuffle(missed), { label: `Opakování chyb · ${g.label}`, repeat: true, again: g.again })) : null,
    g.again ? btn(missed.length ? "secondary" : "primary", "Hrát znovu", again) : null,
    g.harder && sel.level < 3 ? btn("secondary", "Hrát znovu s vyšší obtížností", () => { sel.level++; startSelected(); }) : null,
    btn(g.again || missed.length ? "secondary" : "primary", "Zpět na výběr", () => showHome(true)),
    el("h2", {}, "Otázky z tohoto kola"),
    el("ul", { class: "summary" }, ...history.map(({ q, right }) => el("li", { class: right ? "good" : "bad" },
      el("span", { class: "state", role: "img", "aria-label": right ? "správně" : "špatně" }, right ? "✓" : "✗"),
      el("span", { class: "who" }, q.c === "emoji" ? `Emoji: ${q.q}` : q.q, el("small", {}, "Správně: ", q.s ? link(wiki(q.s), q.a) : q.a)))))));
  title.focus({ preventScroll: true });
}

function celebration() {
  const random = (from, to) => from + Math.random() * (to - from);
  const pieces = Array.from({ length: Math.min(50, Math.round(window.innerWidth / 24)) }, () => {
    const s = el("span", {}, "★");
    for (const [k, v] of Object.entries({ "--x": `${random(0, 96)}%`, "--size": `${random(18, 42)}px`, "--time": `${random(4, 7)}s`, "--delay": `${random(0, 3)}s`, "--sway": `${random(-60, 60)}px`, "--spin": `${random(-360, 360)}deg` })) s.style.setProperty(k, v);
    return s;
  });
  const overlay = el("div", { class: "celebration", "aria-hidden": "true" }, ...pieces);
  setTimeout(() => overlay.remove(), 11000);
  return overlay;
}

/* ---------- Úspěchy ---------- */
function showStats() {
  const d = Store.data;
  const percent = (c, a) => (a ? `${Math.round((c / a) * 100)} %` : "–");
  const records = Object.entries(d.records);
  const title = header("Moje úspěchy", "Ukládá se jen v tomto prohlížeči.");
  mount(el("section", { class: "stats" },
    title,
    el("div", { class: "panel" },
      el("h2", {}, "Celkem"),
      el("p", {}, `Odehraná kola: ${d.rounds} · odpovědi: ${d.answered} · úspěšnost: ${percent(d.correct, d.answered)} · nejdelší šňůra: ${d.bestStreak}`),
      el("h2", {}, "Osobní rekordy"),
      records.length ? el("ul", {}, ...records.map(([length, r]) => el("li", {}, `${length === "0" ? "Nekonečná hra" : `${length} otázek`}: ${r.score} z ${r.total} (${Math.round(r.share * 100)} %)`))) : el("p", {}, "Zatím žádné. Dohraj první kolo."),
      el("h2", {}, "Úspěšnost podle okruhů"),
      el("table", {}, el("thead", {}, el("tr", {}, el("th", { scope: "col" }, "Okruh"), el("th", { scope: "col" }, "Odpovědi"), el("th", { scope: "col" }, "Úspěšnost"))),
        el("tbody", {}, ...CATEGORIES.map((c) => { const s = d.byCat[c.id] || { answered: 0, correct: 0 }; return el("tr", {}, el("th", { scope: "row" }, c.label), el("td", {}, String(s.answered)), el("td", {}, percent(s.correct, s.answered))); }))),
      el("h2", {}, "Nové hry – nejlepší výsledky"),
      el("ul", {}, ...Object.entries(MINI_NAMES).map(([id, name]) => el("li", {}, `${name}: ${d.mini[id] ? `${d.mini[id].score} z ${d.mini[id].total}` : "zatím nehráno"}`))),
      el("h2", {}, "Odznaky"),
      el("ul", { class: "badges" }, ...Store.BADGES.map((b) => {
        const got = d.badges.includes(b.id);
        return el("li", { class: got ? "got" : "" }, iconEl(`badge-${b.id}`, 44), el("span", {}, el("b", {}, b.name), el("small", {}, b.how), el("small", {}, got ? "✓ získáno" : `${Math.min(b.value(d), b.goal)} z ${b.goal}`)));
      }))),
    el("button", { class: "primary", type: "button", onclick: () => showHome(true) }, "Zpět na výběr"),
    el("button", { class: "secondary", type: "button", onclick: () => { if (window.confirm("Opravdu smazat všechny rekordy, odznaky a seznam chyb? Nejde to vrátit.")) { Store.reset(); showStats(); announce("Úspěchy byly smazány."); } } }, "Smazat moje úspěchy")));
  title.querySelector("h1").focus({ preventScroll: true });
}

Store.migrate();
showHome();
