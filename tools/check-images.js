// Ověří, že obrázky z Wikimedia Commons stále existují a načtou se. Spuštění: node tools/check-images.js
"use strict";
global.window = {};
require("../js/data.js");
(async () => {
  const files = [...new Set(window.QUESTIONS.map((q) => q.img).filter(Boolean))];
  let bad = 0;
  for (const file of files) {
    const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=800`;
    try {
      const res = await fetch(url, { headers: { "user-agent": "pohadkovy-kviz-kontrola/1.0 (https://github.com/pjaja/pohadkovy_kviz)" } });
      const type = res.headers.get("content-type") || "";
      const ok = res.ok && type.startsWith("image/");
      if (!ok) bad++;
      console.log(`${ok ? "OK  " : "FAIL"} ${res.status} ${type} ${file}`);
      await res.arrayBuffer();
    } catch (e) { bad++; console.log(`FAIL ${e.message} ${file}`); }
    await new Promise((r) => setTimeout(r, 1500));
  }
  console.log(`\nObrázků: ${files.length}, nedostupných: ${bad}`);
  process.exit(bad ? 1 : 0);
})();
