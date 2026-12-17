// Mapa výběru místa. sel = sdílený výběr {region, country, …}, counts(q) = počítá se otázka do bublin (obtížnost, období, okruhy)?
function regionPicker(sel, counts, onChange) {
  const { WORLD, REGIONS, CONTINENT_OF } = Game;
  const Q = window.QUESTIONS;
  const width = 1672, height = 941; // rozměry ilustrace Evropy
  // Česko je třikrát zvětšené, aby se na něj dalo kliknout.
  const areas = { CZ: '<ellipse cx="1050" cy="452" rx="78" ry="46"/>' };
  const regionName = (code) => (code === WORLD.code ? "Celý svět" : REGIONS.find((r) => r.code === code).name);
  const svgEl = (name, attrs = {}) => { const n = document.createElementNS("http://www.w3.org/2000/svg", name); for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v); return n; };
  const totalOf = (z) => Q.filter((q) => q.z === z).length;
  const countOf = (z) => Q.filter((q) => q.z === z && counts(q)).length;
  // Ilustrované mapy dodala uživatelka; kroužky po státech: [země, x, y, strana nápisu, svislý posun, kód světadílu, krátký název]
  const maps = {
    WORLD: { image: "obrazky/mapa-sveta.webp", w: 1536, h: 1024, pins: [] },
    OC: { image: "obrazky/mapa-oceanie.webp", w: 1536, h: 1024, pins: [["Austrálie", 470, 480, "r", 0, "OC"], ["Nový Zéland", 1190, 885, "r", 0, "OC"]] },
    EU: { image: "obrazky/mapa-evropy.webp", w: width, h: height, pins: [
      ["Dánsko", 735, 345, "l"], ["Spojené království", 470, 360, "l", 0, "EU", "Británie"], ["Francie", 560, 535, "l"], ["Itálie", 940, 720, "r"],
      ["Německo", 830, 440, "l"], ["Belgie", 640, 425, "l"], ["Polsko", 1010, 335, "r"], ["Česko", 1050, 452, "r", 0, "CZ"],
      ["Slovensko", 1170, 525, "r"], ["Rusko", 1290, 265, "r"], ["Finsko", 1040, 150, "r"]] },
    AS: { image: "obrazky/mapa-asie.webp", w: 1536, h: 1024, pins: [["Japonsko", 1370, 430, "l"], ["Korea", 1255, 505, "l"], ["Čína", 1060, 470, "l"], ["Indie", 570, 575, "r"], ["Irák", 250, 490, "r"], ["Írán", 370, 400, "r"], ["Filipíny", 1265, 720, "r"], ["Indonésie", 830, 885, "r"]] },
    NA: { image: "obrazky/mapa-severni-ameriky.webp", w: 765, h: 1023, pins: [["Spojené státy americké", 440, 520, "r", 0, "NA", "USA"], ["Mexiko", 365, 690, "l"], ["Guatemala", 500, 815, "r"]] },
    SA: { image: "obrazky/mapa-jizni-ameriky.webp", w: 764, h: 1023, pins: [["Kolumbie", 235, 190, "r"], ["Brazílie", 520, 330, "r"], ["Uruguay", 500, 640, "r"], ["Argentina", 330, 640, "r"], ["Peru", 190, 370, "r"]] },
    AF: { image: "obrazky/mapa-afriky.webp", w: 1312, h: 1199, pins: [["Egypt", 830, 175, "r"], ["Senegal", 185, 320, "r"], ["Ghana", 330, 465, "r"], ["Tanzanie", 930, 395, "r"], ["Jihoafrická republika", 700, 1000, "r", 0, "AF", "JAR"], ["Etiopie", 1010, 420, "r"]] },
  };
  // Světadíly na mapě světa: poloha kroužku, klikací ovál [cx, cy, rx, ry] a výřez, na který se přiblíží [x, y, šířka, výška].
  const continents = [
    { code: "NA", pin: [285, 300], hit: [290, 275, 240, 200], box: [30, 30, 660, 440] },
    { code: "SA", pin: [425, 645], hit: [420, 700, 135, 220], box: [105, 490, 690, 460] },
    { code: "EU", pin: [790, 280], hit: [790, 250, 165, 130], box: [565, 90, 480, 320] },
    { code: "AF", pin: [765, 570], hit: [790, 620, 195, 220], box: [455, 380, 720, 480] },
    { code: "AS", pin: [1140, 325], hit: [1180, 330, 270, 210], box: [770, 60, 750, 500] },
    { code: "OC", pin: [1335, 770], hit: [1360, 790, 175, 140], box: [1110, 650, 420, 280] },
  ];
  const contOf = (z) => (z === "Česko" ? "CZ" : CONTINENT_OF[z]);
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
  const back = el("button", { class: "back", type: "button", onclick: () => choose(WORLD.code) }, "← Celý svět");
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
    const cx = (bx + bw / 2) / 1536, cy = (by + bh / 2) / 1024, Z = Math.min(1536 / bw, 2.2), w1 = 1536 / Z;
    const x1 = Math.min(1536 - w1, Math.max(0, cx * 1536 - w1 / 2)), y1 = Math.min(1024 - w1 / 1.5, Math.max(0, cy * 1024 - w1 / 3));
    for (let n = 0; n <= 48; n++) {
      const t = n / 48, e = 1 - Math.pow(1 - t, 3), depth = inward ? (1 - Math.cos(Math.PI * t)) / 2 : 1 - e;
      const w = 1536 * Math.pow(w1 / 1536, depth), a = (1536 - w) / (1536 - w1), x = x1 * a, y = y1 * a;
      const seen = inward ? 1 - smooth(t, .3, .85) : smooth(t, 0, .25) * .4 + .6;
      world.push({ transform: `scale(${1536 / w}) translate(${(-x / 1536) * 100}%, ${(-y / 1024) * 100}%)`, opacity: seen, filter: `blur(${(inward ? smooth(t, .3, .85) : 1 - smooth(t, 0, .45)) * 6}px)` });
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
    const svg = svgEl("svg", { viewBox: `0 0 ${m.w} ${m.h}`, class: m.h > m.w ? "world portrait" : "world", "aria-hidden": "true" });
    if (code === "WORLD") svg.classList.add("globe");
    const picture = svgEl("image", { class: "art", width: m.w, height: m.h });
    if (code === "EU") picture.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.append(picture);
    if (code === "EU") {
      // oválek kolem Česka (klikací)
      const g = svgEl("g", { class: "area cz" });
      g.innerHTML = areas.CZ;
      const title = svgEl("title"); title.textContent = "Česko"; g.append(title);
      g.addEventListener("click", () => pick("Česko"));
      svg.append(g); nodes.push([g, "Česko"]);
      const hint = svgEl("text", { class: "hint", x: width - 30, y: height - 30, "text-anchor": "end" });
      hint.textContent = "Kroužek = počet otázek ze státu";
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
    const f = Math.round(m.w * 0.022), soft = svgEl("mask", { id: `soft-${code}`, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: m.w, height: m.h });
    const blur = svgEl("filter", { id: `blur-${code}`, filterUnits: "userSpaceOnUse", x: 0, y: 0, width: m.w, height: m.h }); blur.append(svgEl("feGaussianBlur", { stdDeviation: f / 2 }));
    soft.append(svgEl("rect", { x: f, y: f, width: m.w - 2 * f, height: m.h - 2 * f, rx: f, fill: "#fff", filter: `url(#blur-${code})` }));
    svg.prepend(blur, soft);
    picture.setAttribute("mask", `url(#soft-${code})`);
    // Ztmavení: po výběru země zůstane světlý jen kruh kolem ní a zbytek mapy se zatemní.
    const spotId = `spot-${code}`;
    const defs = svgEl("defs"); const grad = svgEl("radialGradient", { id: spotId, gradientUnits: "userSpaceOnUse", cx: 0, cy: 0, r: m.w * 0.17 });
    for (const [off, op] of [[0, 0], [0.55, 0], [1, 0.66]]) grad.append(svgEl("stop", { offset: off, "stop-color": "#0d1426", "stop-opacity": op }));
    defs.append(grad); svg.append(defs);
    const dim = svgEl("rect", { class: "dim", width: m.w, height: m.h, fill: `url(#${spotId})` });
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
    g.append(svgEl("rect", { x: left ? -w - 14 : 14, y: -18 + dy, width: w, height: 36, rx: 9 }), text, svgEl("circle", { r: 26 }));
    const num = svgEl("text", { class: "num", y: 8, "text-anchor": "middle" }); num.textContent = countOf(z);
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
    const num = svgEl("text", { class: "num", y: 11, "text-anchor": "middle" }); num.textContent = n;
    const title = svgEl("title"); title.textContent = `${name}: ${n} otázek`;
    inner.append(svgEl("rect", { x: -w / 2, y: 40, width: w, height: 36, rx: 9 }), text, svgEl("circle", { r: 40 }), num);
    g.append(inner, title);
    g.addEventListener("click", () => choose(code));
    return g;
  };
  const place = () => {
    nodes.splice(0, nodes.length, ...nodes.filter(([node]) => !node.classList.contains("pin")));
    for (const [code, m] of Object.entries(maps)) pinLayers[code].replaceChildren(...(code === "WORLD" ? continents.map(mkCont) : m.pins.filter((p) => totalOf(p[0]) > 0).map(mkPin)));
    refresh();
  };
  stage.append(...Object.values(svgs), back);
  if (calm) stage.classList.add("calm");
  showMap(sel.region === "CZ" ? "EU" : sel.region);
  const box = el("fieldset", { class: "regions" },
    el("legend", {}, "Odkud pohádky pocházejí?"),
    el("p", { class: "maphelp" }, "Klikni na světadíl a mapa se přiblíží. Pak vyber stát, nebo hraj za celý světadíl."),
    stage, mlist);
  box.place = place;
  return box;
}

