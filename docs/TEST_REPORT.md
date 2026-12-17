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
