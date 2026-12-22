# Opravy a doplňky – 2026-12-21/22
- Medailony mají pevný čtverec 1 : 1 (`img.medallion`), obrázky v detailu Atlasu si drží poměr stran (`width:auto`, `object-fit:contain`).
- Atlas: vlastní ilustrace pro Māuiho (`assets/atlas/maui.webp`, kánoe, kostěný háček a vylovený ostrov). Service worker v14.

# 4.0 (rozpracováno, větev redesign-vizual) – 2026-12-18
## Krok 1: paleta a úvodní obrazovka
- Nová paleta jako CSS proměnné (`:root` v `css/styles.css`): starozlatá `#d2b17a` místo původní oranžové zlaté, krémová a slonovinová, písková, hnědá; doplňkové barvy připravené (teal, mech, vínová, levandulová, růžová). Barvy stavů (správně/špatně) zůstávají čitelné.
- Úvodní obrazovka: akvarelová ilustrace `hero-storybook-world` s nadpisem jako skutečným textem (na telefonu pod obrázkem), ornamentální oddělovač před okruhy, pergamenová textura na dlaždicích okruhů.
- Ikony okruhů, rychlých her a souhrnu nastavení jsou ilustrované medailony z `assets/art/icons` (malá varianta 192 px do velikosti 96 px). Když obrázek chybí, použije se původní SVG ikona.
- Optimalizované obrázky redesignu: 118 souborů WebP, celkem 9 MB (`assets/art`, popis v `assets/art/manifest.json`).
- Service worker v5: předem se stahuje hero, oddělovač, textura a malé ikony.
## Krok 2: Atlas pohádek
- Emoji v Atlasu nahrazena ilustrovanými medailony: nabídka Atlasu, 16 sbírek, druhy záznamů (postava, bytost, předmět, místo, autor), detail záznamu (velký obrázek), uzamčené kartičky jsou šedé.
- Medailony ikon, odznaků a map. symbolů jsou oříznuty a vycentrovány na stejnou velikost (481 px z 512), aby si v mřížce nepřekážely. Service worker v6.
## Krok 3: hra a výsledky
- Po odpovědi místo ✓/✗ voskové pečeti (zelená a rudá); pro čtečky zůstává skrytý text „Správně“ / „Špatně“.
- Výsledek kola: ilustrace nahoře (při 50 % a víc knihovna s listinou, pod 50 % psací stůl s knihou), medaile jako ilustrované odznaky (bronzová zatím jen barevně upravená kniha, chybí samostatná ilustrace), ikony u rekordu a nového odznaku.
- Moje úspěchy: každý odznak má vlastní ilustraci, nezískané jsou šedé.
- Service worker v7.
- Mapové symboly (10) mají jednotný zdobený zlatý rám a krémový střed; původně volné symboly (bytost, pohádka, legenda, mýtus) jsou do rámu vsazené, tenké rámy (postava, film) vyměněné. V aplikaci se zatím nepoužívají.
## Krok 4: mini hry, Odhal pohádku, denní výzva
- Pečeti u odpovědí i v mini hrách a v Odhal pohádku. Na konci každé mini hry a Odhal pohádku je ilustrace hry (`game-*`), u denní výzvy `game-daily-challenge` (poměr 4:3), úvod Odhal pohádku má vlastní scénu.
- Bronzová medaile (`badge-bronze`) a nový `badge-gold` od autorky; náhradní úprava knihy odstraněna. Service worker v8.
- Mapa: kroužky států i světadílů jsou medailony ze `assets/art/map-symbols`. Symbol státu = nejčastější téma jeho otázek (mýty, temné verze, film, lidé a tvůrci, jinak pohádky), světadíly mají korunu; číslo otázek je v tmavém odznáčku. Pod mapou je legenda. Symboly meč, chrám, strom a bytost zatím nemají v datech žádné téma. Service worker v9.
- Opraveno možné přetékání domovské obrazovky o 1 px na šířce 320 px (kolonky rychlých her mohou zalomit text).
- Sbírky „Sourozenci a dvojice“ a „Přátelství a pomoc“ mají zatím zástupnou ikonu, vlastní ilustrace doplní autorka.

---

# 3.1 – 2026-12-18
- Nové akvarelové mapy ve stejném stylu (pergamen, zlatý rám): svět a 6 světadílů, všechny 16:9, uložené v `assets/map/` (`map-world-main`, `map-europe`, `map-asia`, `map-africa`, `map-north-america`, `map-south-america`, `map-oceania`, formát WebP). Staré mapy z `obrazky/` odstraněny (zůstávají v historii gitu).
- Přepočítané souřadnice světadílů a kroužků všech států; data map jsou přehledně na jednom místě v `js/maps.js` (objekty `maps` a `continents`).
- Tlačítko „← Zpět na mapu světa“ vlevo nahoře (na úzkém telefonu zkrácené na „← Svět“), návrat také klávesou Esc.
- Podrobné mapy se po načtení světa potichu přednačtou (ne při úsporném režimu dat), takže první kliknutí na světadíl nebliká.
- Service worker: nová verze mezipaměti.

---

# 3.0 – 2026-12-17
- Nová sekce Atlas pohádek: Prozkoumat svět, Pohádkové sbírky (16), Postavy a předměty (hledání a filtry), Moje sbírka (35 kartiček).
- Nová hra Odhal pohádku (32 obrázků, mřížka 3×3, denní výzva, opakování, statistiky, historie, stažení pro offline).
- 63 nových otázek se zdroji, nový okruh Mýty a legendy světa.
- Nové státy na mapě: Finsko, Etiopie, Írán, Filipíny, Indonésie, Mexiko, Guatemala, Peru.
- Náhodná výzva vybírá ze všech světadílů.
- Service worker: nová verze mezipaměti; uložený postup zachován a doplněn o kartičky.

---

# Starší záznamy

# Změny – verze 2.0 (větev dokonceni-2.0, nezveřejněno)

## Obrázky
- 14 průhledných výřezů (WebP) s neutrálním podkladem. Originály zachovány.

## Obsah
- Opraveny věcné nepřesnosti a nejednoznačnosti, vyrovnány nápadně dlouhé správné odpovědi.
- 8 nových otázek (Afrika, Jižní Amerika, Oceánie), piny nových zemí na mapách.

## Funkce
- Nové hry: Pravda nebo lež, Seřaď děj, Hádej z nápověd.
- Rozehranou hru lze po obnovení stránky dokončit.
- Offline režim a instalace na plochu (nejdřív síť, mezipaměť jako záloha).

## Opravy
- Prodleva 400 ms nahrazena: klávesnice bez prodlevy; u myši a dotyku zůstává 350 ms proti dvojkliku.
- Poškozené uložené údaje už aplikaci neshodí; poškozený záznam se uchová.
- Tlačítka nejméně 44 px.

## Vývoj
- tools/test-browser.js, tools/check-images.js, automatické testy na GitHubu.


## Krok 6 – obrázky z Wikimedia Commons v Atlasu
- 25 položek má obrázek (volné dílo, CC0, CC BY, CC BY-SA) s řádkem „Obrázek: dílo, autor, licence“ v detailu; ostatní zůstávají s ilustrovaným symbolem.
- Nové: `js/atlas-img.js`, `assets/atlas/`, `docs/ATLAS_IMAGES.md`, `tools/atlas-seznam.json`, workflow `obrazky-atlas.yml`; cache `pohadky-v10`.

## Krok 7 – vlastní ilustrace postav a sbírek
- Atlas: vlastní medailony pro Sněhurku, Anansiho, Nü-wu, Manco Cápaca, Kitsune, Duhového hada, Curupiru a Krakonoše (Ilustrace: Pohádkový kvíz). Chybí Māui; Curupira má zatím obrácená chodidla jen v textu.
- Sbírky „Sourozenci a dvojice“ a „Přátelství a pomoc“ mají vlastní ikony; cache `pohadky-v11`.

## Krok 8 – kulturní kontrola
- Ikona sbírky „Čarodějnice a kouzelníci“ ukazovala korunu a žezla; dočasně `icon-magic-items`, čeká na novou ikonu.
- Kumiho: odstraněn japonský obrázek z Commons (postava je korejská); čeká na vlastní ilustraci.
- Zbývá posoudit: kouzelný háček (moderní render), Manco Cápac (oděv), dreamcatcher u amerických tradic, pagoda u asijské mytologie.
