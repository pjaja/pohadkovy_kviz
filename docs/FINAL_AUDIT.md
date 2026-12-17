# Závěrečný audit (2026-12-16)

## Stav před úpravami
634 otázek v 16 okruzích, funkční hra, statistiky, odznaky a mapy. Obrázky šatů a hádanek s barevným pozadím, testováno jen v Chromiu, bez offline režimu. Podrobnosti: docs/AUDIT.md.

## Po úpravách
Viz CHANGELOG.md, CONTENT_REVIEW.md, IMAGE_REVIEW.md, TEST_REPORT.md.

## Posouzení nových her
| Hra | Přínos | Pracnost | Nová data | Mobil | Rozhodnutí |
|---|---|---|---|---|---|
| Pravda, nebo lež | rychlá, i pro mladší | nízká | žádná | výborný | hotovo |
| Seřaď děj | rozvíjí porozumění příběhu | střední | 12 příběhů | dobrý (klepání) | hotovo |
| Hádej z nápověd | napětí, dedukce | střední | 14 hádanek | dobrý | hotovo |
| Co do řady nepatří | dobrý | střední | ručně ověřené skupiny | dobrý | později |
| Přiřaď postavy k pohádkám | dobrý | vyšší | dvojice | horší | později |
| Pohádková cesta | zajímavý pro starší | vysoká | ověřené řetězce | střední | nedoporučeno zatím |

## Rychlost
Kód (HTML, CSS, JS) asi 335 kB bez komprese. Mapy (WebP 0,3–0,6 MB) se načítají podle potřeby; pro offline se předem ukládá jen mapa světa. Další zmenšení map je možné.

## Známá omezení
- Nové hry mají vlastní nejlepší výsledky a neovlivňují statistiky ani odznaky. Po obnovení stránky se neobnovují.
- Rozehraný klasický kvíz pokračuje od první nezodpovězené otázky.
- Statistiky zůstávají jen v daném prohlížeči.
- Obsah není plně ověřen ve zdrojích; na skutečných zařízeních netestováno.
- Autorská práva a licence se v této fázi záměrně neřešily. Před zveřejněním pro jiné je to nutné vyřešit (aplikace je na veřejné adrese GitHub Pages).

## Závěr
Technicky připraveno k dalšímu vývoji a k ověření na telefonu. Obsahově použitelné, ale ne uzavřené: dořešit sporné otázky, věkovou vhodnost a úlohy nových her.
