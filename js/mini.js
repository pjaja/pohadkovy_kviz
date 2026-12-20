// Tři doplňkové hry: Pravda, nebo lež · Seřaď děj · Hádej z nápověd. Vlastní výsledky, hlavní statistiky neovlivňují.
"use strict";
const MINI_NAMES = { pravda: "Pravda, nebo lež", dej: "Seřaď děj", napovedy: "Hádej z nápověd" };

// Události jsou zapsány ve správném pořadí.
const PLOTS = [
  { t: "Červená Karkulka", s: ["Maminka pošle Karkulku za babičkou", "Karkulka potká v lese vlka", "Vlk spolkne babičku i Karkulku", "Myslivec je obě zachrání"] },
  { t: "Perníková chaloupka", s: ["Jeníček a Mařenka zabloudí v lese", "Najdou chaloupku z perníku", "Ježibaba chce Jeníčka vykrmit", "Děti ježibabě utečou a vrátí se domů"] },
  { t: "O dvanácti měsíčkách", s: ["Macecha pošle Marušku v zimě pro fialky", "Maruška najde v lese dvanáct měsíčků u ohně", "Březen nechá vykvést fialky", "Holena se vydá k měsíčkům a už se nevrátí"] },
  { t: "O třech prasátkách", s: ["Prasátka si postaví domečky", "Vlk rozfouká domeček ze slámy", "Prasátka se schovají do zděného domu", "Vlk zděný dům nezboří"] },
  { t: "Sněhurka", s: ["Kouzelné zrcadlo řekne, že Sněhurka je nejkrásnější", "Sněhurka najde domek trpaslíků", "Dostane otrávené jablko", "Princ ji vysvobodí a vezme si ji"] },
  { t: "Popelka (Tři oříšky)", s: ["Popelka dostane tři oříšky", "Z oříšku vyklouznou plesové šaty", "Popelka na plese uteče princi", "Princ ji pozná podle střevíčku"] },
  { t: "Šípková Růženka", s: ["Sudičky přijdou k narozené princezně", "Princezna se píchne o vřeteno", "Celý zámek usne a zaroste trním", "Princ princeznu probudí polibkem"] },
  { t: "O veliké řepě", s: ["Dědeček zasadí řepu", "Řepa vyroste obrovská", "Dědeček volá na pomoc babičku a další", "Společně řepu vytáhnou"] },
  { t: "O Koblížkovi", s: ["Babička upeče koblížek", "Koblížek se skutálí z okna do světa", "Uteče zajíci, vlkovi i medvědovi", "Liška koblížek přelstí a sní"] },
  { t: "Hrnečku, vař!", s: ["Dívka dostane v lese kouzelný hrneček", "Hrneček doma vaří kaši", "Maminka neví, jak ho zastavit", "Kaše zaplaví celou ves"] },
  { t: "Sůl nad zlato", s: ["Král se ptá dcer, jak ho mají rády", "Maruška řekne, že jako sůl, a král ji vyžene", "V království dojde sůl", "Maruška se vrátí a král pozná cenu soli"] },
  { t: "O Budulínkovi", s: ["Babička a dědeček nechají Budulínka doma samotného", "Budulínek pustí lišku do světnice", "Liška ho odnese do nory", "Dědeček s babičkou ho vysvobodí"] },
];
// Nápovědy od nejtěžší po nejlehčí; správný název je první v možnostech (pořadí se míchá).
const RIDDLES = [
  { c: ["Na začátku stojí slib, který se nesmí porušit.", "Hrdinka má doma dvě nepříjemné příbuzné.", "Pomůže jí dvanáct mužů u ohně."], o: ["O dvanácti měsíčkách", "Popelka", "Sůl nad zlato", "O princezně se zlatou hvězdou"] },
  { c: ["Hrdina sní kousek zvláštního jídla.", "Od té chvíle rozumí řeči zvířat.", "Hledá princeznu s vlasy barvy zlata."], o: ["Zlatovláska", "Tři zlaté vlasy děda Vševěda", "Princ Bajaja", "Dlouhý, Široký a Bystrozraký"] },
  { c: ["Manželé moc touží po dítěti.", "Muž přinese z lesa pařez.", "„Snědl jsem máslo, bochník chleba…“"], o: ["Otesánek", "O Nesytovi", "O Koblížkovi", "O veliké řepě"] },
  { c: ["Hrdinka nosí jídlo nemocnému příbuznému.", "Po cestě poruší maminčinu radu.", "„Proč máš tak velké uši?“"], o: ["Červená Karkulka", "Perníková chaloupka", "Sněhurka", "O Budulínkovi"] },
  { c: ["Zlá žena se často ptá na jednu věc.", "Hrdinka najde útočiště v domku v lese.", "Žije se sedmi malými přáteli."], o: ["Sněhurka", "Popelka", "Šípková Růženka", "Zlatovláska"] },
  { c: ["Tři bytosti předpovídají osud.", "Všechno v zámku se zastaví na sto let.", "Na začátku neštěstí je vřeteno."], o: ["Šípková Růženka", "Sněhurka", "Tři zlaté vlasy děda Vševěda", "Rumplcimprcampr"] },
  { c: ["Chudý mlynář zanechá tři dědice.", "Nejmladší si myslí, že dostal nejméně.", "Jeho zvíře chce boty."], o: ["Kocour v botách", "Brémští muzikanti", "Hloupý Honza", "Oslí kůže"] },
  { c: ["Hrdinové už svým pánům nestačí.", "Vydají se společně do jednoho města.", "Osel, pes, kočka a kohout."], o: ["Brémští muzikanti", "O třech prasátkách", "Zajíc a ježek", "Sedm havranů"] },
  { c: ["Dívka má splnit nemožný úkol ze slámy.", "Pomocník chce za pomoc velkou odměnu.", "Zachrání ji, když uhodne jeho jméno."], o: ["Rumplcimprcampr", "Hrnečku, vař!", "Čert a Káča", "Chytrá horákyně"] },
  { c: ["Dívka odpovídá na hádanky mocného muže.", "Přijde ani pěšky, ani na voze.", "Říká se jí Manka."], o: ["Chytrá horákyně", "Sůl nad zlato", "Princezna ze mlejna", "Čert a Káča"] },
  { c: ["Hrdina je velmi malé dítě přání.", "Pochází z plodu ovoce.", "Na Ogří ostrov jde se psem, opicí a bažantem."], o: ["Momotaró", "Urašima Taró", "Sun Wu-kchung", "Paleček"] },
  { c: ["Vypravěčka má před sebou poslední noc.", "Příběh vždy přeruší v nejlepším.", "Jmenuje se Šahrazád."], o: ["Tisíc a jedna noc", "Aladinova lampa", "Sindibád námořník", "Ali Baba a čtyřicet loupežníků"] },
  { c: ["Hrdinka žije pod hladinou.", "Za nohy vymění svůj hlas.", "Napsal ji Hans Christian Andersen."], o: ["Malá mořská víla", "Sněhová královna", "Rusalka", "Palečka"] },
  { c: ["Hrdinka hledá kamaráda, kterému se změnilo srdce.", "Cestou potká soba a loupežnickou holčičku.", "Chlapec se jmenuje Kay."], o: ["Sněhová královna", "Malá mořská víla", "Děvčátko se sirkami", "Křesadlo"] },
];

// Společný rámec: kola, body, závěr.
function miniRun(id, items, total, render) {
  let index = 0, score = 0;
  const step = () => {
    if (index >= items.length) {
      const record = Store.mini(id, score, total);
      announce(`Konec hry. ${score} z ${total}.`);
      const t = el("h1", { class: "big", tabIndex: -1 }, `${score} z ${total}`);
      mount(el("section", { class: "result" }, sceneBanner("games", { pravda: "game-truth-or-lie", dej: "game-arrange-story", napovedy: "game-guess-clues" }[id]), el("p", { class: "lead" }, MINI_NAMES[id]), t,
        record ? el("p", { class: "record" }, iconEl("res-record", 36), "Nový osobní rekord!") : null,
        el("button", { class: "primary", type: "button", onclick: () => startMini(id) }, "Hrát znovu"),
        el("button", { class: "secondary", type: "button", onclick: () => showHome(true) }, "Zpět na výběr")));
      return t.focus({ preventScroll: true });
    }
    const title = el("h1", { class: "prompt", tabIndex: -1 }, `${MINI_NAMES[id]} · ${index + 1} z ${items.length}`);
    const card = el("section", { class: "question" }, title);
    const item = items[index++];
    const finish = (right, points, text, extra) => {
      score += points;
      announce(text);
      const next = el("button", { class: "primary", type: "button", onclick: step }, index >= items.length ? "Ukázat výsledek" : "Další →");
      card.append(el("div", { class: `feedback ${right ? "good" : "bad"}` }, el("h2", {}, iconEl(right ? "seal-correct" : "seal-incorrect", 40), el("span", { class: "sr-only" }, right ? "Správně. " : "Špatně. "), text), extra || null), next);
      next.focus({ preventScroll: true });
      next.scrollIntoView({ behavior: scrollBehavior(), block: "nearest" });
    };
    mount(el("div", { class: "bar" }, el("button", { class: "home", type: "button", onclick: () => showHome(true) }, "← Domů"), el("span", { class: "score" }, `Body: ${score}`)), card);
    render(item, card, finish);
    title.focus({ preventScroll: true });
  };
  step();
}
const answerButton = (n, text, onclick) => el("button", { class: "answer", type: "button", value: text, onclick },
  el("span", { class: "key", "aria-hidden": "true" }, String(n)), el("span", { class: "text" }, text));

// Pravda, nebo lež: vzniká z běžných otázek (respektuje vybrané místo, obtížnost a okruhy).
const tfFits = (q) => !q.pic && !q.x && !["emoji", "uryvky", "princezny", "zabery", "hlasky", "presmycky"].includes(q.c) && !/z těchto|trojici|NEPATŘÍ|tento|tato|Sečtěte/i.test(q.q);
function startTrueFalse() {
  let source = pool().filter(tfFits);
  if (source.length < 10) source = Q.filter((q) => q.l <= sel.level && tfFits(q));
  const items = Game.pick(source, 10).map((q) => { const truth = Math.random() < 0.5; return { q, truth, offered: truth ? q.a : q.w[Math.floor(Math.random() * 3)] }; });
  miniRun("pravda", items, items.length, ({ q, truth, offered }, card, finish) => {
    const buttons = ["Pravda", "Lež"].map((label, i) => answerButton(i + 1, label, () => {
      if (card.dataset.done) return;
      card.dataset.done = "1";
      const right = (label === "Pravda") === truth;
      buttons.forEach((b) => { b.disabled = true; b.classList.add((b.value === "Pravda") === truth ? "good" : b.value === label ? "bad" : "dim"); });
      finish(right, right ? 1 : 0, right ? "Správně!" : "Tentokrát ne.", el("div", {}, el("p", {}, `Správná odpověď na otázku: ${q.a}`), q.f ? el("p", { class: "fact" }, q.f) : null));
    }));
    card.append(el("p", { class: "statement" }, q.q), el("p", { class: "proposal" }, `Odpověď: ${offered}`), el("div", { class: "answers", role: "group", "aria-label": "Je to pravda?" }, ...buttons));
  });
}

// Seřaď děj: klepej na události v pořadí, poslední volbu lze vrátit.
function startPlots() {
  const items = Game.shuffle(PLOTS).slice(0, 5);
  miniRun("dej", items, items.length, (plot, card, finish) => {
    const chosen = [];
    let order = Game.shuffle(plot.s);
    while (order.join() === plot.s.join()) order = Game.shuffle(plot.s);
    const buttons = order.map((text) => answerButton("·", text, () => {
      if (card.dataset.done || chosen.includes(text)) return;
      chosen.push(text);
      paint();
      if (chosen.length < plot.s.length) return;
      card.dataset.done = "1";
      undo.remove();
      const right = chosen.every((s, i) => s === plot.s[i]);
      buttons.forEach((b) => { b.disabled = true; b.classList.add(chosen.indexOf(b.value) === plot.s.indexOf(b.value) ? "good" : "bad"); });
      finish(right, right ? 1 : 0, right ? "Správně!" : "Pořadí je jiné.", right ? null : el("ol", {}, ...plot.s.map((s) => el("li", {}, s))));
    }));
    const undo = el("button", { class: "secondary", type: "button", disabled: true, onclick: () => { chosen.pop(); paint(); } }, "Vrátit poslední volbu");
    const paint = () => {
      for (const b of buttons) {
        const n = chosen.indexOf(b.value) + 1;
        b.firstChild.textContent = n || "·";
        b.setAttribute("aria-label", n ? `${b.value} – zvoleno jako ${n}.` : b.value);
      }
      undo.disabled = !chosen.length;
    };
    card.append(el("p", { class: "statement" }, `${plot.t}: seřaď události od první po poslední.`), el("div", { class: "steps" }, ...buttons), undo);
  });
}

// Hádej z nápověd: 3 body po první nápovědě, 2 po druhé, 1 po třetí.
function startRiddles() {
  const items = Game.shuffle(RIDDLES).slice(0, 5);
  miniRun("napovedy", items, items.length * 3, (r, card, finish) => {
    let shown = 1;
    const list = el("ol", { class: "clues", "aria-live": "polite" }, el("li", {}, r.c[0]));
    const more = el("button", { class: "secondary", type: "button", onclick: () => { list.append(el("li", {}, r.c[shown++])); if (shown === r.c.length) more.remove(); } }, "Další nápověda (o bod méně)");
    const buttons = Game.shuffle(r.o).map((text, i) => answerButton(i + 1, text, () => {
      if (card.dataset.done) return;
      card.dataset.done = "1";
      more.remove();
      const right = text === r.o[0], points = right ? 4 - shown : 0;
      buttons.forEach((b) => { b.disabled = true; b.classList.add(b.value === r.o[0] ? "good" : b.value === text ? "bad" : "dim"); });
      finish(right, points, right ? `Správně! Body: ${points}` : `Správně je: ${r.o[0]}`);
    }));
    card.append(el("p", { class: "statement" }, "Která pohádka to je?"), list, more, el("div", { class: "answers", role: "group", "aria-label": "Možné odpovědi" }, ...buttons));
  });
}

function startMini(id) { ({ pravda: startTrueFalse, dej: startPlots, napovedy: startRiddles })[id](); }
function miniMenu() {
  const info = { pravda: ["mix", "10 rychlých tvrzení podle tvého výběru"], dej: ["svet", "poskládej příběh do správného pořadí"], napovedy: ["presmycky", "čím dřív uhodneš, tím víc bodů"] };
  return el("section", { class: "minis", "aria-label": "Další hry" }, el("h2", {}, "Další hry"),
    el("div", { class: "quicks" }, ...Object.entries(MINI_NAMES).map(([id, name]) => el("button", { class: "quick", type: "button", onclick: () => startMini(id) },
      iconEl(info[id][0], 44), el("span", {}, el("b", {}, name), el("small", {}, info[id][1]))))));
}
