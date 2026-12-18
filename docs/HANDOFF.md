# Předávací dokument: redesign 4.0 Pohádkového kvízu

Stav k 18. 12. 2026. Pro další sezení (Claude nebo člověk), které na redesignu naváže.

## Kde co je
- Repozitář: `pjaja/pohadkovy_kviz`, web https://pjaja.github.io/pohadkovy_kviz/ (GitHub Pages z `main`).
- Redesign je na větvi **`redesign-vizual`**, zatím NENÍ v `main`. Záloha původní verze: větev `zaloha-pred-redesignem-2` (= `main` 650696f). Do `main` se slučuje jen se souhlasem autorky.
- Soubor `.nojekyll` musí zůstat, jinak nasazení GitHub Pages padá.
- Aplikace je statická, bez sestavování: `index.html`, `css/styles.css`, `js/*.js`, `sw.js` (service worker, cache `pohadky-v9`), `manifest.webmanifest`.
- Zdrojové obrázky (PNG/JPG od autorky): Disk `…/48 Work/Kvíz/Obrázky pro kvíz` a `Mapa pro kvíz`. Webové WebP: `assets/art/` v repozitáři, seznam v `assets/art/manifest.json` (a `asset-manifest.csv` na Disku).
- Dokumenty designu na Disku: `Kvíz/DESIGN_SYSTEM/` (paleta, typografie, manuál stylu, pravidla ilustrací, katalog obrázků).
- Stav projektu: projektový dokument `claude/pohadkovy-kviz-stav.md`; změny po krocích v `docs/CHANGELOG.md`.

## Co je hotové
| Krok | Obsah |
|---|---|
| 1 | Paleta jako CSS proměnné, úvodní obrazovka s ilustrací, ilustrované ikony okruhů a rychlých her |
| 2 | Atlas pohádek (nabídka, sbírky, katalog, detail), medailony sjednocené na stejnou velikost |
| 3 | Pečeti u odpovědí, ilustrace a medaile ve výsledku kola, odznaky v Moje úspěchy |
| 4 | Mini hry, Odhal pohádku, denní výzva (ilustrace her), nová bronzová a zlatá medaile |
| 5 | Mapové symboly: jednotný rám, medailony na mapě místo kroužků, legenda |

## Jak ilustrace fungují
- `js/icons.js`: mapa `ICON_ART` (id → cesta v `assets/art/` bez přípony). `iconEl(id, velikost)` vrátí `<img>`; do velikosti 96 px bere malou variantu `-sm.webp` (192 px). Když obrázek chybí nebo id není v mapě, použije se původní SVG ikona. Nová ikona = nový řádek v `ICON_ART` plus soubor (a jeho `-sm`).
- `js/ui.js`: `storyHero`, `divider`, `sceneBanner(skupina, název, š, v)` (scény 16:9 a denní výzva 4:3), `resultBanner`, `medalEl`.
- `js/maps.js`: `SYMBOL_OF` a `SYMBOLS` určují symbol státu podle nejčastějšího okruhu otázek; legenda pod mapou.
- Medailony (ikony, odznaky, symboly) mají objekt zhruba 481 z 512 px. Nové obrázky je nutné oříznout a vycentrovat stejně, jinak v mřížce vypadají různě velké.
- Nový obrázek: PNG s průhledností z Disku → oříznout podle alfa kanálu → centrovat na 94 % plátna (512 px ikony a symboly, 768 px odznaky) → WebP kvalita 86 → varianta `-sm` 192 px → zapsat do `ICON_ART` a do `SHELL` v `sw.js`, zvýšit číslo cache.

## Testy
- `node tools/validate.js`, `node tools/test-logic.js` (20 testů).
- `node tools/test-browser.js chromium|firefox|webkit` (65 kontrol včetně přístupnosti axe a přetékání na šířkách od 320 px). Na GitHubu běží automaticky po každém pushi (workflow `Testy`); poslední commit větve prošel ve všech třech prohlížečích.
- Zkouška na skutečném telefonu zatím nebyla.
- `tools/check-images.js` v sandboxu padá kvůli blokovanému Wikimedia, na GitHubu prochází.

## Otevřené
1. Ilustrace sbírek **Sourozenci a dvojice** a **Přátelství a pomoc** (zatím zástupné ikony `icon-czech-fairy-tales`, `icon-evening-tales` v `ICON_ART`: `col-dvojice`, `col-pratelstvi`). Prompt pro Gemini je v konverzaci; soubory `icon-siblings-pairs`, `icon-friendship-help`.
2. Okruh „Postavy a předměty“ používá pro všechny postavy jednu ikonu (`kind-postava`), případně zvážit víc variant.
3. `icon-japonsko` používá obecnou asijskou mytologii.
4. Symboly meč, chrám, strom, bytost se na mapě nepoužívají (nemají odpovídající téma v datech).
5. Mapa světa bez rámu, polární oblasti: nejsou potřeba, dokud je nebude chtít nějaká obrazovka.
6. Obrázek `result-success` má světlé okraje (nepoužívá se), `game-daily-challenge` je 4:3.
7. Zveřejnění: nejdřív zkouška na telefonu, potom pull request `redesign-vizual` → `main` a souhlas autorky. Práva k obrázkům se v této fázi neřeší.
8. Dosud neověřené otázky a věková vhodnost: viz `docs/CONTENT_REVIEW.md`.

## Pravidla, na kterých jsme se dohodly
- Odpovědi a texty v aplikaci spisovnou češtinou; v aplikaci písma Alegreya (nadpisy) a Source Sans 3 (text).
- Nic se nezveřejňuje bez souhlasu autorky.
- Po každém dokončeném kroku: testy, commit, push, aktualizace `docs/CHANGELOG.md` a projektového dokumentu.
