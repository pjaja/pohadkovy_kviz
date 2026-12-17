// Testy v prohlížeči (Playwright). Spuštění: npm i --no-save playwright axe-core && node tools/test-browser.js [chromium|firefox|webkit]
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const pw = require("playwright");
const root = path.join(__dirname, ".."), name = process.argv[2] || "chromium";
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };
let failed = 0, passed = 0;
const check = (ok, label, extra = "") => { ok ? passed++ : failed++; console.log(`${ok ? "OK  " : "FAIL"} ${label}${extra ? " – " + extra : ""}`); };

(async () => {
  const server = http.createServer((req, res) => {
    const file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/\/$/, "/index.html"));
    fs.readFile(file, (err, data) => { res.writeHead(err ? 404 : 200, { "content-type": types[path.extname(file)] || "application/octet-stream" }); res.end(err ? "" : data); });
  });
  await new Promise((r) => server.listen(0, r));
  const url = `http://localhost:${server.address().port}/`;
  const browser = await pw[name].launch();
  const errors = [];
  const open = async (opts = {}) => {
    const context = await browser.newContext({ serviceWorkers: "block", ...opts });
    // Obrázky z Wikimedia Commons se v testu nestahují (test nesmí záviset na cizím serveru).
    await context.route(/wikimedia\.org/, (r) => r.abort());
    const page = await context.newPage();
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|wikimedia|ERR_FAILED/i.test(m.text())) errors.push(m.text()); });
    await page.goto(url);
    return { context, page };
  };
  const wait = (p, ms = 400) => p.waitForTimeout(ms);
  const answered = (p) => p.evaluate(() => Store.data.answered);

  let { context, page } = await open();
  check(await page.locator(".go").isEnabled(), "úvodní obrazovka se načte");

  // Ovládání hry
  await page.locator(".go").click(); await wait(page);
  await page.locator(".answer").first().click();
  check((await answered(page)) === 1, "klik zapíše jednu odpověď");
  await page.locator(".answer").first().click({ force: true }).catch(() => {});
  await page.keyboard.press("2");
  check((await answered(page)) === 1, "po odpovědi nejde odpovědět znovu");
  await page.locator(".primary").dblclick(); await wait(page, 100);
  check((await answered(page)) === 1 && (await page.locator(".answer:not(:disabled)").count()) === 4, "dvojklik na „Další“ neodpoví na novou otázku");
  await page.keyboard.down("3"); await page.keyboard.down("3"); await page.keyboard.up("3");
  check((await answered(page)) === 2, "klávesa s opakováním zapíše jednu odpověď");

  // Obnovení stránky
  await page.reload();
  await page.locator(".resume").click();
  check((await page.locator(".prompt").textContent()).startsWith("Otázka 3 "), "po obnovení stránky hra pokračuje 3. otázkou");
  check((await answered(page)) === 2, "obnovení nic nezapočítá dvakrát");
  for (let i = 2; i < 10; i++) { await page.keyboard.press("1"); await page.locator(".primary").click(); }
  check(await page.locator(".result").isVisible(), "kolo o 10 otázkách dojde k výsledku");
  await page.reload();
  check((await page.locator(".resume").count()) === 0, "po dohrání se rozehraná hra nenabízí");

  // Poškozené úložiště
  for (const bad of ["{{{", "null", "[1,2]", '{"wrong":null,"byCat":7,"answered":"x","daily":[],"mini":null}']) {
    await page.evaluate((v) => localStorage.setItem("pohadkovy-kviz-v1", v), bad);
    await page.evaluate(() => localStorage.setItem("pohadkovy-kviz-v1-hra", "{nesmysl"));
    await page.reload();
    await page.locator(".go").click(); await wait(page); await page.keyboard.press("1");
    check((await answered(page)) === 1, `poškozená data neshodí aplikaci: ${bad.slice(0, 20)}`);
  }
  // Starý záznam (bez nových polí) zůstane zachovaný
  await page.evaluate(() => { localStorage.clear(); localStorage.setItem("pohadkovy-kviz-v1", JSON.stringify({ rounds: 3, answered: 30, correct: 20, records: { 10: { share: 0.9, score: 9, total: 10 } }, badges: ["rada"] })); });
  await page.reload();
  check(await page.evaluate(() => Store.data.rounds === 3 && Store.data.records[10].score === 9 && Store.data.badges[0] === "rada"), "staré statistiky a rekordy se nepřijdou nazmar");

  // Kombinace výběru
  const combos = await page.evaluate(() => {
    const out = { empty: 0, played: 0, bad: [] };
    for (const region of ["WORLD", ...Game.REGIONS.map((r) => r.code)]) for (const level of [1, 2, 3]) for (const cat of [null, ...Game.CATEGORIES.map((c) => c.id)]) for (const length of [5, 10, 20, 0]) {
      const found = Game.filter(Q, { region, country: null, level, era: 0, cats: cat ? new Set([cat]) : null });
      const picked = Game.pick(found, length);
      if (!found.length) out.empty++; else if (!picked.length || (length && picked.length > length)) out.bad.push([region, level, cat, length]); else out.played++;
    }
    return out;
  });
  check(!combos.bad.length, "kombinace světadíl × obtížnost × okruh × délka", `${combos.played} hratelných, ${combos.empty} prázdných`);
  await page.evaluate(() => { sel.region = "SA"; sel.cats = new Set(["japonsko"]); showHome(); });
  check(await page.locator(".go").isDisabled(), "prázdný výběr zakáže tlačítko Spustit");
  await page.evaluate(() => { sel.region = "WORLD"; sel.cats = new Set(); showHome(); });
  for (const [label, run] of [["denní výzva", "startDaily()"], ["náhodná výzva", "startRandom()"], ["nekonečná hra", "startGame(Game.pick(Q, 0), { label: 'x', length: 0 })"]]) {
    await page.evaluate(run);
    check((await page.locator(".answer").count()) === 4, label);
  }
  await page.evaluate(() => startGame(Game.pick(Q, 3), { label: "t", length: 5 }));
  for (let i = 0; i < 3; i++) { await wait(page); await page.locator(".answer").first().click(); await page.locator(".primary").click(); }
  const repeat = page.locator("button", { hasText: "Zopakovat chyby" });
  if (await repeat.count()) { await repeat.click(); check((await page.locator(".answer").count()) === 4, "opakování chyb"); }
  await page.evaluate(() => showStats());
  check(await page.locator(".stats table").isVisible(), "statistiky");

  // Vlastní obrázky: všechny se načtou, výřezy mají skutečnou průhlednost
  const pics = await page.evaluate(async () => {
    const out = { total: 0, broken: [], opaque: [], cut: 0 };
    for (const src of new Set(Q.map((q) => q.pic).filter(Boolean))) {
      out.total++;
      const img = new Image(); img.src = src;
      try { await img.decode(); } catch { out.broken.push(src); continue; }
      if (!src.startsWith("obrazky/vyrez/")) continue;
      out.cut++;
      const c = document.createElement("canvas"); c.width = img.naturalWidth; c.height = img.naturalHeight;
      const x = c.getContext("2d"); x.drawImage(img, 0, 0);
      if (x.getImageData(0, 0, 1, 1).data[3] !== 0 || x.getImageData(c.width - 1, 0, 1, 1).data[3] !== 0) out.opaque.push(src);
    }
    return out;
  });
  check(!pics.broken.length, "všechny vlastní obrázky se načtou", `${pics.total} souborů ${pics.broken.join(" ")}`);
  check(!pics.opaque.length && pics.cut === 14, "výřezy mají průhledné pozadí", `${pics.cut} výřezů ${pics.opaque.join(" ")}`);

  // Nové hry
  await page.evaluate(() => showHome());
  await page.evaluate(() => startMini("pravda"));
  for (let i = 0; i < 10; i++) { await page.locator(".answer").first().click(); await page.locator(".primary").click(); }
  check(await page.locator(".result").isVisible(), "Pravda, nebo lež – celé kolo");
  await page.evaluate(() => startMini("dej"));
  for (let i = 0; i < 5; i++) {
    const texts = await page.evaluate(() => { const t = document.querySelector(".statement").textContent.split(":")[0]; return PLOTS.find((p) => p.t === t).s; });
    for (const t of texts) await page.locator(`.answer[value="${t.replace(/"/g, '\\"')}"]`).click();
    await page.locator(".primary").click();
  }
  check((await page.locator("h1.big").textContent()) === "5 z 5", "Seřaď děj – správné pořadí dá plný počet");
  await page.evaluate(() => startMini("napovedy"));
  for (let i = 0; i < 5; i++) {
    const right = await page.evaluate(() => RIDDLES.find((r) => r.c[0] === document.querySelector(".clues li").textContent).o[0]);
    await page.locator(".secondary").click();
    await page.locator(`.answer[value="${right}"]`).click();
    await page.locator(".primary").click();
  }
  check((await page.locator("h1.big").textContent()) === "10 z 15", "Hádej z nápověd – bodování");
  await context.close();

  // Atlas
  ({ context, page } = await open());
  for (const [label, run] of [["Prozkoumat svět", "showExplore()"], ["Sbírky", "showCollections()"], ["Katalog", "showCatalog()"], ["Moje sbírka", "showMyCards()"], ["Odhal pohádku", "showRevealMenu()"]]) {
    await page.evaluate(run);
    check((await page.locator("#app h1").count()) === 1 && (await page.locator(".card, .field, .panel").count()) > 0, label);
  }
  await page.evaluate(() => showExplore());
  const all = await page.locator(".panel h2").textContent();
  await page.locator(".mlist button, .world .area, .pin").first().waitFor({ state: "attached" });
  await page.evaluate(() => { atlasSel.region = "AF"; atlasSel.country = "Ghana"; document.querySelector(".panel").remove(); showExplore(); });
  check(all === "Celý svět" && (await page.locator(".panel h2").textContent()) === "Ghana" && (await page.locator(".panel .card").count()) === 1, "mapa v atlasu filtruje obsah");
  await page.evaluate(() => showCatalog());
  await page.locator("input[type=search]").fill("sipk");
  const none = await page.locator(".cards li").count();
  await page.locator("input[type=search]").fill("karkul");
  check(none === 0 && (await page.locator(".cards li").count()) === 1, "vyhledávání v katalogu bez diakritiky");
  await page.locator("input[type=search]").fill("");
  await page.locator("select").nth(1).selectOption("OC");
  check((await page.locator(".cards li").count()) === 3, "filtr podle původu");
  await page.evaluate(() => { localStorage.clear(); });
  await page.evaluate(() => { localStorage.setItem("pohadkovy-kviz-v1", JSON.stringify({ rounds: 1, answered: 1, correct: 1, seen: ["q0635"], wrong: [] })); });
  await page.reload();
  check(await page.evaluate(() => Store.data.cards.includes("anansi") && Store.data.rounds === 1), "starší záznam: kartičky se doplní, historie zůstane");
  await page.evaluate(() => { localStorage.clear(); });
  await page.reload();
  await page.evaluate(() => { const q = Q.find((x) => x.id === "q0635"); Store.answer(q, true, 1); });
  check(await page.evaluate(() => Store.data.cards.join() === "anansi"), "správná odpověď odemkne kartičku");
  await page.evaluate(() => startReveal(REVEAL.slice(0, 2)));
  check((await page.locator(".answer:not(:disabled)").count()) === 0 && (await page.locator(".tile").count()) === 9, "Odhal pohádku: před prvním polem nejde hádat");
  await page.locator(".tile").first().press("Enter");
  check((await page.locator(".answer:not(:disabled)").count()) === 4, "pole jde odkrýt klávesnicí");
  const right = await page.evaluate(() => REVEAL[0].answer);
  await page.locator(`.answer:not([value="${right}"])`).first().click();
  check((await page.locator(".answer:not(:disabled)").count()) === 0, "po chybě se čeká na další pole");
  await page.locator(".reveal-tools button").first().click();
  await page.locator(`.answer[value="${right}"]`).click();
  check((await page.locator(".feedback h2").textContent()).includes("100 bodů"), "bodování po dvou polích");
  await page.locator(".feedback ~ .primary, .question .primary").first().click();
  for (let i = 0; i < 9; i++) await page.locator(".tile:not(.open)").first().click();
  const second = await page.evaluate(() => REVEAL[1].answer);
  await page.locator(`.answer[value="${second}"]`).click();
  check((await page.locator(".feedback h2").textContent()).includes("20 bodů"), "celý obrázek = 20 bodů");
  await page.reload();
  check(await page.evaluate(() => Store.data.reveal.played === 2 && Store.data.reveal.points === 120 && Store.data.reveal.history.length === 2), "výsledky hry se uloží");
  const sizes = await page.evaluate(async () => { const bad = []; for (const x of REVEAL) { const i = new Image(); i.src = x.img; try { await i.decode(); if (i.naturalWidth !== x.w || i.naturalHeight !== x.h) bad.push(x.id); } catch { bad.push(x.id); } } return bad; });
  check(!sizes.length, "všechny obrázky hry se načtou bez deformace", sizes.join(" "));
  if (name === "chromium") {
    ({ context, page } = await open({ serviceWorkers: "allow" }));
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.evaluate(() => showRevealMenu());
    await page.locator("button", { hasText: "bez připojení" }).click();
    await page.locator("button", { hasText: "Obrázky jsou uložené" }).waitFor();
    await context.setOffline(true);
    check(await page.evaluate(async () => { for (const x of REVEAL) { const r = await fetch(x.img).catch(() => null); if (!r?.ok) return false; } return true; }), "stažené obrázky hry fungují bez připojení");
  }
  await context.close();

  // Šířky displeje a velikost dotykových prvků
  for (const [w, h] of [[320, 640], [360, 740], [375, 667], [390, 844], [430, 932], [768, 1024], [1024, 768], [1440, 900], [844, 390]]) {
    ({ context, page } = await open({ viewport: { width: w, height: h }, hasTouch: w < 800 }));
    const problems = [];
    const audit = async (screen) => {
      const r = await page.evaluate(() => {
        const over = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        const small = [...document.querySelectorAll("button, label.chip")].filter((n) => { const b = n.getBoundingClientRect(); return b.width && (b.height < 43.5 || b.width < 43.5); }).map((n) => n.textContent.slice(0, 20));
        return { over, small };
      });
      if (r.over > 0) problems.push(`${screen}: přetéká o ${r.over}px`);
      if (r.small.length) problems.push(`${screen}: malé prvky ${[...new Set(r.small)].join(", ")}`);
    };
    await audit("domů");
    for (const [screen, run] of [["šaty", "startGame([Q.find(q=>q.c==='princezny')],{label:'t'})"], ["mapa JA", "sel.region='SA';showHome()"], ["mapa Afriky", "sel.region='AF';showHome()"], ["statistiky", "showStats()"], ["děj", "startMini('dej')"], ["nápovědy", "startMini('napovedy')"], ["atlas", "showExplore()"], ["katalog", "showCatalog()"], ["moje sbírka", "showMyCards()"], ["sbírky", "showCollections()"], ["odhal menu", "showRevealMenu()"], ["odhal hra", "startReveal([REVEAL[0]])"], ["dlouhá otázka", "startGame([...Q].sort((a,b)=>(b.q+b.a+b.w.join('')).length-(a.q+a.a+a.w.join('')).length).slice(0,1),{label:'t'})"]]) {
      await page.evaluate(run);
      await audit(screen);
    }
    check(!problems.length, `zobrazení ${w}×${h}`, problems.join(" | "));
    await context.close();
  }

  // Přístupnost (axe-core, pravidla WCAG 2 A/AA)
  try {
    const axe = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
    ({ context, page } = await open({ reducedMotion: "reduce" }));
    for (const [screen, run] of [["domů", "0"], ["otázka", "startGame(Game.pick(Q,2),{label:'t'})"], ["po odpovědi", "document.querySelector('.answer').click()"], ["statistiky", "showStats()"], ["nová hra", "startMini('dej')"], ["atlas", "showExplore()"], ["katalog", "showCatalog()"], ["moje sbírka", "showMyCards()"], ["odhal menu", "showRevealMenu()"], ["odhal hra", "startReveal([REVEAL[0]])"]]) {
      await page.evaluate(run); await wait(page, 500);
      await page.evaluate(axe);
      const v = await page.evaluate(async () => (await window.axe.run({ runOnly: ["wcag2a", "wcag2aa", "wcag21aa"] })).violations.map((x) => `${x.id} (${x.nodes.length}: ${x.nodes[0].target})`));
      check(!v.length, `přístupnost: ${screen}`, v.join("; "));
    }
    await context.close();
  } catch (e) { console.log("PŘESKOČENO přístupnost: " + e.message); }

  // Offline (service worker) – automatizace to spolehlivě umí jen v Chromiu
  if (name === "chromium") {
    ({ context, page } = await open({ serviceWorkers: "allow" }));
    await page.evaluate(() => navigator.serviceWorker.ready);
    await wait(page, 1500);
    await context.setOffline(true);
    await page.reload();
    check((await page.locator(".go").count()) === 1, "po prvním načtení funguje i bez připojení");
    await context.close();
  }

  check(!errors.length, "žádné chyby v konzoli", [...new Set(errors)].slice(0, 5).join(" | "));
  await browser.close();
  server.close();
  console.log(`\n${name}: prošlo ${passed}, neprošlo ${failed}`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
