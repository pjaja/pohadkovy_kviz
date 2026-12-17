# Protokol o testech – verze 3.0 (2026-12-17)

Spuštěno na GitHub Actions (běh 50060288852, větev `atlas-3.0`, commit 36afdfd).

| Test | Výsledek |
|---|---|
| Kontrola databáze (`tools/validate.js`) | 705 otázek, 0 chyb, 20 upozornění |
| Testy logiky (`tools/test-logic.js`) | 20 z 20 |
| Chromium (`tools/test-browser.js`) | 65 z 65 |
| Firefox | 63 z 63 |
| WebKit (jádro Safari) | 63 z 63 |

Šířky displeje: 320, 360, 375, 390, 430, 768, 1024, 1440 px a mobil na šířku. Přístupnost: automatická kontrola axe-core na hlavních obrazovkách.

## Netestováno
- Skutečný telefon a tablet, instalace na plochu, čtečka obrazovky.
- Denní výzva a výběr sbírky ve hře Odhal pohádku nemají vlastní prohlížečový test.
- Filtr mapy ověřen nastavením výběru v kódu, ne kliknutím do mapy.
- Nové státy na mapách světadílů zkontrolovány jen částečně (Oceánie a jižní okraje map ne).
- Věcná správnost starších otázek (viz CONTENT_REVIEW.md).

## Výpis z Chromia
```
OK   úvodní obrazovka se načte
OK   klik zapíše jednu odpověď
OK   po odpovědi nejde odpovědět znovu
OK   dvojklik na „Další“ neodpoví na novou otázku
OK   klávesa s opakováním zapíše jednu odpověď
OK   po obnovení stránky hra pokračuje 3. otázkou
OK   obnovení nic nezapočítá dvakrát
OK   kolo o 10 otázkách dojde k výsledku
OK   po dohrání se rozehraná hra nenabízí
OK   poškozená data neshodí aplikaci: {{{
OK   poškozená data neshodí aplikaci: null
OK   poškozená data neshodí aplikaci: [1,2]
OK   poškozená data neshodí aplikaci: {"wrong":null,"byCat
OK   staré statistiky a rekordy se nepřijdou nazmar
OK   kombinace světadíl × obtížnost × okruh × délka – 880 hratelných, 848 prázdných
OK   prázdný výběr zakáže tlačítko Spustit
OK   denní výzva
OK   náhodná výzva
OK   nekonečná hra
OK   opakování chyb
OK   statistiky
OK   všechny vlastní obrázky se načtou – 31 souborů 
OK   výřezy mají průhledné pozadí – 14 výřezů 
OK   Pravda, nebo lež – celé kolo
OK   Seřaď děj – správné pořadí dá plný počet
OK   Hádej z nápověd – bodování
OK   Prozkoumat svět
OK   Sbírky
OK   Katalog
OK   Moje sbírka
OK   Odhal pohádku
OK   mapa v atlasu filtruje obsah
OK   vyhledávání v katalogu bez diakritiky
OK   filtr podle původu
OK   starší záznam: kartičky se doplní, historie zůstane
OK   správná odpověď odemkne kartičku
OK   Odhal pohádku: před prvním polem nejde hádat
OK   pole jde odkrýt klávesnicí
OK   po chybě se čeká na další pole
OK   bodování po dvou polích
OK   celý obrázek = 20 bodů
OK   výsledky hry se uloží
OK   všechny obrázky hry se načtou bez deformace
OK   stažené obrázky hry fungují bez připojení
OK   zobrazení 320×640
OK   zobrazení 360×740
OK   zobrazení 375×667
OK   zobrazení 390×844
OK   zobrazení 430×932
OK   zobrazení 768×1024
OK   zobrazení 1024×768
OK   zobrazení 1440×900
OK   zobrazení 844×390
OK   přístupnost: domů
OK   přístupnost: otázka
OK   přístupnost: po odpovědi
OK   přístupnost: statistiky
OK   přístupnost: nová hra
OK   přístupnost: atlas
OK   přístupnost: katalog
OK   přístupnost: moje sbírka
OK   přístupnost: odhal menu
OK   přístupnost: odhal hra
OK   po prvním načtení funguje i bez připojení
OK   žádné chyby v konzoli
chromium: prošlo 65, neprošlo 0
```

---

# Starší záznamy

# Zpráva o testech (2026-12-16)

## Výsledky (GitHub Actions, běh 49921730132, větev dokonceni-2.0)
| Test | Výsledek |
|---|---|
| Kontrola databáze (tools/validate.js) | 642 otázek, 0 chyb, 20 upozornění |
| Logika hry (tools/test-logic.js) | 14 z 14 |
| Chromium (tools/test-browser.js) | 42 z 42 |
| Firefox | 41 z 41 |
| WebKit (jádro Safari) | 41 z 41 |
| Obrázky z Wikimedia Commons | 26 z 26 dostupných |

Offline režim se automaticky testuje jen v Chromiu (proto o jeden test více).

## Co testy pokrývají
Jednu odpověď na otázku (klik, dvojklik, opakovaná klávesa), obnovení stránky, poškozené a staré uložené údaje, kombinace světadílů, obtížností, okruhů a délek, denní a náhodnou výzvu, opakování chyb, statistiky, průhlednost výřezů, tři nové hry, šířky 320–1440 px a na šířku 844×390, dotykové prvky od 44 px, automatickou kontrolu přístupnosti (axe, WCAG 2 A/AA) na vybraných obrazovkách, chyby v konzoli.

## Co otestováno nebylo
- Žádný skutečný telefon ani tablet. Šířky displeje jsou simulace.
- Skutečné Safari na iPhonu a Macu (WebKit běžel na Linuxu).
- Čtečka obrazovky (VoiceOver, TalkBack).
- Instalace na plochu a chování offline na zařízení.
- Výřezy v bezpečných zónách u telefonů s výřezem displeje.
- Dlouhodobé používání.
- V testech prohlížečů jsou obrázky z Commons záměrně blokovány.
