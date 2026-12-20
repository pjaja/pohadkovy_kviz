// Mapa výběru místa. sel = sdílený výběr {region, country, …}, counts(q) = počítá se otázka do bublin (obtížnost, období, okruhy)?
function regionPicker(sel, counts, onChange) {
  const { WORLD, REGIONS, CONTINENT_OF } = Game;
  const Q = window.QUESTIONS;
  // Všechny ilustrace jsou 16:9 (1344 × 756 px); souřadnice jsou v soustavě 1536 × 864, takže kroužky mají na každé mapě stejnou velikost.
  const W = 1536, H = 864;
  // Česko je třikrát zvětšené, aby se na něj dalo kliknout.
  const areas = { CZ: '<ellipse cx="775" cy="522" rx="62" ry="34"/>' };
  const regionName = (code) => (code === WORLD.code ? "Celý svět" : REGIONS.find((r) => r.code === code).name);
  const svgEl = (name, attrs = {}) => { const n = document.createElementNS("http://www.w3.org/2000/svg", name); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v); return n; };
  const totalOf = (z) => Q.filter((q) => q.z === z).length;
  const countOf = (z) => Q.filter((q) => q.z === z && counts(q)).length;
  // Ilustrované mapy dodala uživatelka (assets/map/). Kroužky po státech: [země, x, y, strana nápisu, svislý posun, kód světadílu, krátký název]
  // Nová země nebo pohádka = jeden řádek v seznamu pins příslušného světadílu.
  const maps = {
    WORLD: { image: "assets/map/map-world-main.webp", pins: [] },
    OC: { image: "assets/map/map-oceania.webp", pins: [["Austrálie", 560, 520, "r", 0, "OC"], ["Nový Zéland", 950, 630, "r", 0, "OC"]] },
    EU: { image: "assets/map/map-europe.webp", pins: [
      ["Dánsko", 700, 405, "l"], ["Spojené království", 480, 440, "l", 0, "EU", "Británie"], ["Francie", 540, 570, "l"], ["Itálie", 780, 710, "l"],
      ["Německo", 705, 468, "r"], ["Belgie", 585, 510, "l"], ["Polsko", 860, 430, "r"], ["Česko", 775, 522, "l", 0, "CZ"],
      ["Slovensko", 890, 552, "r"], ["Rusko", 1180, 430, "r"], ["Finsko", 910, 250, "r"]] },
    AS: { image: "assets/map/map-asia.webp", pins: [["Japonsko", 1270, 440, "r"], ["Korea", 1148, 415, "l"], ["Čína", 1020, 470, "l"], ["Indie", 650, 600, "l"], ["Irák", 365, 465, "l"], ["Írán", 480, 470, "r"], ["Filipíny", 1140, 650, "r"], ["Indonésie", 1090, 740, "l"]] },
    NA: { image: "assets/map/map-north-america.webp", pins: [["Spojené státy americké", 780, 560, "l", 0, "NA", "USA"], ["Mexiko", 690, 650, "r"], ["Guatemala", 815, 775, "r"]] },
    SA: { image: "assets/map/map-south-america.webp", pins: [["Kolumbie", 625, 165, "l"], ["Brazílie", 880, 400, "r"], ["Uruguay", 830, 585, "r"], ["Argentina", 730, 640, "r"], ["Peru", 640, 340, "l"]] },
    AF: { image: "assets/map/map-africa.webp", pins: [["Egypt", 865, 255, "l"], ["Senegal", 440, 375, "l"], ["Ghana", 585, 420, "l"], ["Tanzanie", 930, 550, "r"], ["Jihoafrická republika", 810, 735, "r", 0, "AF", "JAR"], ["Etiopie", 935, 370, "r"]] },
  };
  // Světadíly na mapě světa: poloha kroužku, klikací ovál [cx, cy, rx, ry] a výřez, na který se přiblíží [x, y, šířka, výška].
  const continents = [
    { code: "NA", pin: [300, 330], hit: [310, 330, 240, 150], box: [70, 190, 540, 330] },
    { code: "SA", pin: [525, 590], hit: [525, 625, 100, 140], box: [370, 470, 340, 300] },
    { code: "EU", pin: [830, 285], hit: [830, 305, 110, 85], box: [680, 200, 330, 200] },
    { code: "AF", pin: [830, 530], hit: [835, 545, 130, 150], box: [660, 390, 350, 310] },
    { code: "AS", pin: [1190, 330], hit: [1190, 350, 270, 150], box: [880, 200, 600, 360] },
    { code: "OC", pin: [1310, 615], hit: [1320, 635, 140, 85], box: [1150, 530, 390, 220] },
  ];
  const contOf = (z) => (z === "Česko" ? "CZ" : CONTINENT_OF[z]);
  // Symbol u státu = nejčastější téma jeho otázek (medailony z assets/art/map-symbols).
  const SYMBOL_OF = { myty: "myth", temne: "legend", filmy: "film", vecernicky: "film", animace: "film", japonsko: "film", herci: "character", oceneni: "character", pisne: "character" };
  const SYMBOLS = { myth: "Mýty a báje", legend: "Temné verze pohádek", film: "Filmy a seriály", character: "Lidé a tvůrci", "fairy-tale": "Pohádky a hádanky" };
  const symbolOf = (z) => {
    const n = {};
    for (const q of Q) if (q.z === z) { const k = SYMBOL_OF[q.c] || "fairy-tale"; n[k] = (n[k] || 0) + 1; }
    return Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0] || "fairy-tale";
  };
  const medal = (symbol, r) => svgEl("image", { href: `assets/art/map-symbols/map-symbol-${symbol}${r <= 48 ? "-sm" : ""}.webp`, x: -r, y: -r, width: 2 * r, height: 2 * r, preserveAspectRatio: "xMidYMid meet", class: "medal", "aria-hidden": "true" });
  const nodes = [];
  // Je místo „rozsvícené“ (odpovídá výběru)? Bez výběru jsou rozsvícena všechna.
  const pinLit = (z) => sel.region === WORLD.code || (sel.country ? sel.country === z : sel.region === contOf(z) || (sel.region === "EU" && contOf(z) === "CZ"));
  // Na mobilu místo drobných kroužků: pod mapou tlačítka světadílů, po přiblížení tlačítka států.
  const mlist = el("div", { class: "mlist" });
  const countIn = (code) => Q.filter((q) => (code === WORLD.code || q.r === code || (code === "EU" && q.r === "CZ")) && counts(q)).length;
  const mkItem = (label, n, pressed, onclick, cls = "") => {
    const b = el("button", { type: "button", class: cls, onclick, disabled: !n && !pressed }, el("span", {}, label), el("b", {}, String(n)));
    b.setAttribute("aria-pressed", String(pressed));
    return b;
  };
  const list = () => {
    const cont = sel.region === "CZ" ? "EU" : sel.region;
    if (cont === WORLD.code) {
      mlist.replaceChildren(mkItem("Celý svět", countIn(WORLD.code), true, () => choose(WORLD.code), "all"),
        mkItem("Česko", countIn("CZ"), false, () => choose("CZ")),
        ...continents.map((c) => mkItem(regionName(c.code), countIn(c.code), false, () => choose(c.code))));
      return;
    }
    const states = maps[cont].pins.filter((p) => totalOf(p[0]) > 0).sort((a, b) => countOf(b[0]) - countOf(a[0]));
    mlist.replaceChildren(mkItem(`${regionName(cont)}: vše`, countIn(cont), !sel.country && sel.region !== "CZ", () => choose(cont), "all"),
      ...states.map((p) => mkItem(p[6] || p[0], countOf(p[0]), sel.country === p[0] || (p[0] === "Česko" && sel.region === "CZ"), () => pick(p[0]))));
  };
  const refresh = () => {
    const focused = mlist.contains(document.activeElement) ? document.activeElement.firstChild.textContent : null;
    list();
    if (focused) [...mlist.children].find((b) => b.firstChild.textContent === focused)?.focus({ preventScroll: true });
    for (const [node, z] of nodes) { node.classList.toggle("off", !pinLit(z)); node.classList.toggle("sel", !!sel.country && sel.country === z); }
    for (const [code, m] of Object.entries(maps)) {
      const pin = sel.country && m.pins.find((q) => q[0] === sel.country);
      const [dim, grad] = dimLayers[code] || [];
      if (!dim) continue;
      if (pin) { grad.setAttribute("cx", pin[1]); grad.setAttribute("cy", pin[2]); }
      dim.classList.toggle("on", !!pin);
    }
  };
  // Přechod mezi mapami: svět se přibližuje ke světadílu a jeho podrobná mapa se v tomtéž pohybu prolíná z jeho místa na celé plátno (zpět obráceně).
  // Animuje se jen transform a průhlednost celých vrstev, plátno nemění velikost, takže nic neposkočí ani neproblikne.
  const stage = el("div", { class: "stage" });
  const back = el("button", { class: "back", type: "button", "aria-label": "Zpět na mapu světa", onclick: () => choose(WORLD.code) }, "← ", el("span", { class: "long" }, "Zpět na mapu světa"), el("span", { class: "short" }, "Svět"));
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Podrobné mapy se stahují, až když jsou potřeba.
  const ready = {};
  const load = (code) => (ready[code] ||= (() => {
    const m = maps[code], node = svgs[code].querySelector("image.art");
    node.setAttribute("href", m.image);
    const img = new Image(); img.src = m.image;
    return img.decode().catch(() => { stage.dataset.failed = "1"; });
  })());
  let shown = null, run = 0, running = [];
  const only = (name) => {
    for (const a of running) a.cancel();
    running = [];
    for (const [code, m] of Object.entries(svgs)) { m.toggleAttribute("hidden", code !== name); m.classList.remove("zooming"); m.style.willChange = ""; }
    back.hidden = name === "WORLD"; shown = name;
  };
  const smooth = (t, a, b) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
  const mix = (a, b, k) => a + (b - a) * k;
  // Svět se jen mírně přiblíží ke světadílu a rozplyne se; mapa světadílu se přitom roztáhne z jeho místa.
  // Při oddalování se mapa světadílu hned stahuje a rozpouští, takže pod ní je okamžitě vidět svět.
  const fly = (code, inward, ms) => {
    const [bx, by, bw, bh] = continents.find((c) => c.code === code).box, world = [], detail = [];
    const cx = (bx + bw / 2) / W, cy = (by + bh / 2) / H, Z = Math.min(W / bw, 2.2), w1 = W / Z, h1 = w1 * H / W;
    const x1 = Math.min(W - w1, Math.max(0, cx * W - w1 / 2)), y1 = Math.min(H - h1, Math.max(0, cy * H - h1 / 2));
    for (let n = 0; n <= 48; n++) {
      const t = n / 48, e = 1 - Math.pow(1 - t, 3), depth = inward ? (1 - Math.cos(Math.PI * t)) / 2 : 1 - e;
      const w = W * Math.pow(w1 / W, depth), a = (W - w) / (W - w1), x = x1 * a, y = y1 * a;
      const seen = inward ? 1 - smooth(t, .3, .85) : smooth(t, 0, .25) * .4 + .6;
      world.push({ transform: `scale(${W / w}) translate(${(-x / W) * 100}%, ${(-y / H) * 100}%)`, opacity: seen, filter: `blur(${(inward ? smooth(t, .3, .85) : 1 - smooth(t, 0, .45)) * 6}px)` });
      // k = 0: malá mapa na místě světadílu, k = 1: celé plátno
      const k = inward ? e : 1 - e, size = mix(.45, 1, k), px = mix(cx, .5, k) - size / 2, py = mix(cy, .5, k) - size / 2;
      const opacity = inward ? smooth(t, .05, .55) : 1 - smooth(t, 0, .42);
      detail.push({ transform: `translate(${px * 100}%, ${py * 100}%) scale(${size})`, opacity, filter: `blur(${(1 - opacity) * 7}px)` });
    }
    const layers = [[svgs.WORLD, world], [svgs[code], detail]];
    running = layers.map(([node, frames]) => {
      node.removeAttribute("hidden"); node.classList.add("zooming"); node.style.willChange = "transform, opacity, filter";
      return node.animate(frames, { duration: calm ? 1 : ms, fill: "both", easing: "linear" });
    });
    return Promise.all(running.map((a) => a.finished));
  };
  const showMap = async (name) => {
    load(name);
    if (!shown) return only(name);
    if (shown === name) return;
    const prev = shown, me = ++run;
    only(prev);
    shown = name; back.hidden = name === "WORLD";
    await Promise.race([load(name), new Promise((done) => setTimeout(done, 1500))]);
    if (me !== run) return;
    try {
      if (prev !== "WORLD") { await fly(prev, false, name === "WORLD" ? 850 : 600); if (me !== run) return; only("WORLD"); shown = name; back.hidden = name === "WORLD"; }
      if (name !== "WORLD") { await fly(name, true, 950); if (me !== run) return; }
    } catch { return; } // přechod přerušila další volba
    only(name);
  };
  const choose = (code, z = null) => {
    sel.region = code; sel.country = z;
    refresh();
    showMap(code === "CZ" ? "EU" : code);
    onChange();
  };
  // druhé kliknutí na vybraný stát zruší výběr státu a nechá zvolený celý světadíl
  const pick = (z) => (sel.region === contOf(z) && sel.country === z ? choose(contOf(z) === "CZ" ? "EU" : contOf(z)) : choose(contOf(z), z));
  const svgs = {};
  const pinLayers = {};
  const dimLayers = {};
  for (const [code, m] of Object.entries(maps)) {
    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}`, class: "world", "aria-hidden": "true" });
    if (code === "WORLD") svg.classList.add("globe");
    const picture = svgEl("image", { class: "art", width: W, height: H, preserveAspectRatio: "none" });
    svg.append(picture);
    if (code === "EU") {
      // oválek kolem Česka (klikací)
      const g = svgEl("g", { class: "area cz" });
      g.innerHTML = areas.CZ;
      const title = svgEl("title"); title.textContent = "Česko"; g.append(title);
      g.addEventListener("click", () => pick("Česko"));
      svg.append(g); nodes.push([g, "Česko"]);
      const hint = svgEl("text", { class: "hint", x: W - 100, y: H - 36, "text-anchor": "end" });
      hint.textContent = "Symbol = nejčastější téma, číslo = počet otázek ze státu";
      svg.append(hint);
    }
    if (code === "WORLD") {
      for (const c of continents) {
        const [cx, cy, rx, ry] = c.hit;
        const area = svgEl("ellipse", { class: "area", cx, cy, rx, ry });
        const title = svgEl("title"); title.textContent = regionName(c.code); area.append(title);
        area.addEventListener("click", () => choose(c.code));
        svg.append(area);
      }
      pinLayers[code] = svgEl("g", { class: "pins" });
      svg.append(pinLayers[code]);
      svgs[code] = svg;
      continue;
    }
    // Ztmavení: po výběru země zůstane světlý jen kruh kolem ní a zbytek mapy se zatemní.
    const spotId = `spot-${code}`;
    const defs = svgEl("defs"); const grad = svgEl("radialGradient", { id: spotId, gradientUnits: "userSpaceOnUse", cx: 0, cy: 0, r: W * 0.17 });
    for (const [off, op] of [[0, 0], [0.55, 0], [1, 0.66]]) grad.append(svgEl("stop", { offset: off, "stop-color": "#0d1426", "stop-opacity": op }));
    defs.append(grad); svg.append(defs);
    const dim = svgEl("rect", { class: "dim", width: W, height: H, fill: `url(#${spotId})` });
    dimLayers[code] = [dim, grad]; svg.append(dim);
    pinLayers[code] = svgEl("g", { class: "pins" });
    svg.append(pinLayers[code]);
    svgs[code] = svg;
  }
  // Šířka nápisu se měří na plátně stejným písmem, jaké používá nápis na mapě, aby rámeček nikdy nepřesahoval ani nebyl zbytečně široký.
  const measure = document.createElement("canvas").getContext("2d");
  measure.font = '700 22px Alegreya, Georgia, serif';
  const labelWidth = (t) => measure.measureText(t).width;
  const mkPin = ([z, cx, cy, side, dy = 0, , short]) => {
    const label = short || z;
    const w = Math.ceil(labelWidth(label)) + 32, left = side === "l";
    // zlatý kroužek s počtem otázek jako na mapě pohádek, vedle něj název státu
    const g = svgEl("g", { class: "pin", transform: `translate(${cx} ${cy})` });
    const text = svgEl("text", { x: left ? -32 : 32, y: 7 + dy, "text-anchor": left ? "end" : "start" }); text.textContent = label;
    if (dy) g.append(svgEl("path", { d: `M0,0 L${left ? -16 : 16},${dy}`, stroke: "#6a4b26", "stroke-width": 3, fill: "none" }));
    g.append(svgEl("rect", { x: left ? -w - 14 : 14, y: -18 + dy, width: w, height: 36, rx: 9 }), text, svgEl("circle", { r: 31 }), medal(symbolOf(z), 29));
    g.append(svgEl("circle", { class: "badge", cx: 22, cy: 23, r: 15 }));
    const num = svgEl("text", { class: "num", x: 22, y: 30, "text-anchor": "middle" }); num.textContent = countOf(z);
    g.append(num);
    if (!countOf(z)) g.classList.add("empty");
    const title = svgEl("title"); title.textContent = countOf(z) ? `${z}: ${countOf(z)} otázek` : `${z}: žádné otázky pro zvolený výběr`; g.append(title);
    g.addEventListener("click", () => pick(z));
    nodes.push([g, z]);
    return g;
  };
  // Souhrnný kroužek světadílu: počet otázek pro zvolenou obtížnost a pod ním název.
  const mkCont = ({ code, pin: [cx, cy] }) => {
    const name = regionName(code), n = countIn(code);
    const w = Math.ceil(labelWidth(name)) + 32;
    const g = svgEl("g", { class: "pin cont", transform: `translate(${cx} ${cy})` }), inner = svgEl("g", { class: "in" });
    const text = svgEl("text", { y: 65, "text-anchor": "middle" }); text.textContent = name;
    const num = svgEl("text", { class: "num", x: 32, y: 40, "text-anchor": "middle" }); num.textContent = n;
    const title = svgEl("title"); title.textContent = `${name}: ${n} otázek`;
    inner.append(svgEl("rect", { x: -w / 2, y: 40, width: w, height: 36, rx: 9 }), text, svgEl("circle", { r: 45 }), medal("crown", 42), svgEl("circle", { class: "badge", cx: 32, cy: 33, r: 20 }), num);
    g.append(inner, title);
    g.addEventListener("click", () => choose(code));
    return g;
  };
  const place = () => {
    nodes.splice(0, nodes.length, ...nodes.filter(([node]) => !node.classList.contains("pin")));
    for (const [code, m] of Object.entries(maps)) pinLayers[code].replaceChildren(...(code === "WORLD" ? continents.map(mkCont) : m.pins.filter((p) => totalOf(p[0]) > 0).map(mkPin)));
    refresh();
  };
  // Klávesa Esc vrátí podrobnou mapu zpět na mapu světa (posluchač se sám odpojí, když se výběr překreslí).
  const onKey = (e) => {
    if (!stage.isConnected) return document.removeEventListener("keydown", onKey);
    if (e.key === "Escape" && shown && shown !== "WORLD" && !e.defaultPrevented) { e.preventDefault(); choose(WORLD.code); }
  };
  document.addEventListener("keydown", onKey);
  stage.append(...Object.values(svgs), back);
  if (calm) stage.classList.add("calm");
  showMap(sel.region === "CZ" ? "EU" : sel.region);
  // Po načtení světa se podrobné mapy potichu přednačtou, aby první kliknutí na světadíl nebliklo.
  if (!navigator.connection?.saveData) setTimeout(() => (window.requestIdleCallback || setTimeout)(() => Object.keys(maps).forEach((code) => load(code)), { timeout: 4000 }), 800);
  const box = el("fieldset", { class: "regions" },
    el("legend", {}, "Odkud pohádky pocházejí?"),
    el("p", { class: "maphelp" }, "Klikni na světadíl a mapa se přiblíží. Pak vyber stát, nebo hraj za celý světadíl."),
    stage,
    el("ul", { class: "maplegend", "aria-label": "Význam symbolů na mapě" }, ...Object.entries(SYMBOLS).map(([k, name]) => el("li", {}, el("img", { src: `assets/art/map-symbols/map-symbol-${k}-sm.webp`, width: 28, height: 28, alt: "", decoding: "async" }), name))),
    mlist);
  box.place = place;
  return box;
}

