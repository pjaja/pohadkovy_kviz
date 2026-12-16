# Pohádkový kvíz – audit, změny a testy (16. 12. 2026)

## Shrnutí

- Zachováno všech 634 otázek a všech 16 kategorií. Žádná otázka nebyla odstraněna ani nově vymyšlena.
- Upraveno 29 otázek. Nejzávažnější: dva chybní režiséři, chyba v morseovce, dvě nejednoznačné otázky a interní poznámka viditelná hráčům.
- **Hlavní nevyřešené riziko: 31 vlastních obrázků (záběry z filmů, šaty princezen, barevné hádanky apod.) nemá doloženou licenci a web je veřejný.**
- Obsahová kontrola byla redakční (přečteny všechny otázky) a sporná místa ověřena vyhledáváním. **Nešlo o ověření každého z 634 faktů proti zdroji** a odkazy na zdroje nebylo možné automaticky otevřít.

## A. Audit

### Původní stav
Jeden soubor index.html (284 kB, data, styly i kód dohromady), země původu u prvních 451 otázek přiřazované podle pořadí v poli, všech 7 map (asi 4 MB) se stahovalo hned při otevření, státy na mapě nešly ovládat klávesnicí na počítači, výsledek bez procent a medailí, pevná délka 10 otázek.

### Počty
| Ukazatel | Počet |
|---|---|
| Otázek celkem | 634 |
| Začátečník / Pokročilý / Znalec | 100 / 270 / 264 |
| S vlastním obrázkem | 31 |
| S obrázkem z Wikimedia Commons | 26 |
| Se zajímavostí (vysvětlením) | 632 |
| S externím zdrojem (s, u nebo src) | 615 |
| S úryvkem nebo hláškou | 29 |
| S rokem | 342 |
| Bez zdroje | 19 |
| Bez země | 1 |

| Kategorie | Celkem | Začátečník | Pokročilý | Znalec | S obrázkem | Se zajímavostí | Se zdrojem |
|---|---|---|---|---|---|---|---|
| Pohádkový svět | 179 | 24 | 69 | 86 | 15 | 177 | 170 |
| Filmové pohádky | 80 | 3 | 35 | 42 | 8 | 80 | 80 |
| Herci a tvůrci | 65 | 6 | 22 | 37 | 0 | 65 | 65 |
| Animované | 55 | 11 | 31 | 13 | 14 | 55 | 55 |
| Čeští autoři | 43 | 7 | 16 | 20 | 1 | 43 | 43 |
| Večerníčky | 43 | 11 | 23 | 9 | 2 | 43 | 43 |
| Emoji hádanky | 42 | 28 | 13 | 1 | 0 | 42 | 42 |
| Japonské pohádky | 24 | 1 | 11 | 12 | 0 | 24 | 24 |
| Úryvky | 21 | 6 | 8 | 7 | 0 | 21 | 21 |
| Ocenění | 20 | 0 | 6 | 14 | 0 | 20 | 20 |
| Písně | 17 | 2 | 6 | 9 | 0 | 17 | 17 |
| Původní temné verze | 11 | 1 | 4 | 6 | 0 | 11 | 1 |
| Záběry z pohádek | 9 | 0 | 9 | 0 | 9 | 9 | 9 |
| Šifry a přesmyčky | 9 | 0 | 3 | 6 | 0 | 9 | 9 |
| Hlášky | 8 | 0 | 6 | 2 | 0 | 8 | 8 |
| Šaty princezen | 8 | 0 | 8 | 0 | 8 | 8 | 8 |

| Světadíl | Otázek |
|---|---|
| Česko | 265 |
| Evropa (bez Česka) | 184 |
| Severní Amerika | 86 |
| Asie | 79 |
| Austrálie a Oceánie | 11 |
| Afrika | 6 |
| Jižní Amerika | 3 |

| Země | Otázek |
|---|---|
| Česko | 265 |
| Spojené státy americké | 86 |
| Německo | 54 |
| Francie | 51 |
| Japonsko | 36 |
| Spojené království | 31 |
| Dánsko | 25 |
| Irák | 21 |
| Čína | 15 |
| Austrálie | 11 |
| Itálie | 10 |
| Rusko | 7 |
| Korea | 5 |
| Egypt | 3 |
| Slovensko | 2 |
| Indie | 2 |
| Jihoafrická republika | 2 |
| Argentina | 2 |
| Belgie | 2 |
| Polsko | 1 |
| Tanzanie | 1 |
| Kolumbie | 1 |
| neuvedena | 1 |

| Období | Otázek |
|---|---|
| 1930–1949 | 9 |
| 1950–1969 | 68 |
| 1970–1989 | 102 |
| 1990–2009 | 105 |
| 2010–2029 | 58 |
| bez roku | 292 |

Období vychází z roku filmu nebo seriálu; otázky bez roku jsou jen ve volbě „Všechna období“.

### Opravené otázky
| ID | Původní otázka | Problém | Závažnost | Oprava (původní → nové) |
|---|---|---|---|---|
| q0152 | Od kterého roku se uděluje Oscar za nejlepší celovečerní animovaný film? | nejednoznačná otázka (rok filmů × rok ceremonie) | vysoká | otázka: Od kterého roku se uděluje Oscar za nejlepší celovečerní animovaný film? → Za filmy z kterého roku se poprvé udílel Oscar za nejlepší celovečerní animovaný film?<br>odpověď: Od roku 2001 → Za rok 2001<br>nabídka: Od roku 1937; Od roku 1975; Od roku 1995 → Za rok 1937; Za rok 1975; Za rok 1995<br>zajímavost: Proto Oscara v této kategorii nemohly dostat například Lví král nebo Kráska a zvíře. → Cena se poprvé předávala v roce 2002. Proto ji nemohly dostat například Lví král nebo Kráska a zvíře. |
| q0163 | Který Pixarův film o Toy Story získal Oscara za nejlepší animovaný film? | nejednoznačná: Oscara mají Toy Story 3 i 4 | vysoká | otázka: Který Pixarův film o Toy Story získal Oscara za nejlepší animovaný film? → Který z filmů o Toy Story získal Oscara za nejlepší animovaný film za rok 2010? |
| q0345 | Kdo napsal muzikál podle Disneyho Tarzana (1999)? | Phil Collins nenapsal muzikál, jen písně | vysoká | otázka: Kdo napsal muzikál podle Disneyho Tarzana (1999)? → Kdo napsal písně pro muzikál podle Disneyho Tarzana?<br>zajímavost: Muzikál vznikl v roce 2006. → Muzikál měl premiéru v roce 2006 a vychází z filmu z roku 1999. |
| q0442 | Ze které pohádky je tento záběr? | CHYBNÝ režisér (Moskalyk → Janečková) | vysoká | zajímavost: Pohádku natočil v roce 1973 Antonín Moskalyk. → Televizní pohádku natočila v roce 1973 režisérka Vlasta Janečková. |
| q0444 | Ze které pohádky je tento záběr? | CHYBNÁ režisérka (Poledňáková → Smyczek) | vysoká | zajímavost: Film z roku 1997 natočila Marie Poledňáková. → Film z roku 1997 natočil Karel Smyczek. |
| q0564 | Které pohádkové zvíře se ukrývá v následující zprávě zapsané Morseovou abecedou? (··· ·· — −··· ·−) | CHYBA v morseovce (písmeno M) | vysoká | otázka: Které pohádkové zvíře se ukrývá v následující zprávě zapsané Morseovou abecedou? (··· ·· — −··· ·−) → Které pohádkové zvíře se ukrývá v následující zprávě zapsané Morseovou abecedou? (··· ·· −− −··· ·−) |
| q0617 | V jakém německém městě stojí zámek, kde se podle tradice narodila předloha Sněhurky? | hráči se zobrazovala interní poznámka o „screenshotu“ | vysoká | zajímavost: Předlohou byla podle tradice baronka Maria Sophia von Erthal, narozená roku 1725. V zámku, dnes muzeu, je k vidění zrcadlo z rodinné sklárny. Screenshot uvádí rok 1729, oficiální zdroje města Lohr ale uvádějí 1725. → Předlohou byla podle tradice baronka Maria Sophia von Erthal, narozená roku 1725. V zámku, dnes muzeu, je k vidění zrcadlo z rodinné sklárny. Někdy se uvádí rok 1729, oficiální zdroje města Lohr ale uvádějí 1725. |
| q0004 | Kdo napsal pohádku Malá mořská víla? | neúplný konec příběhu | střední | zajímavost: Andersen ji napsal v roce 1837. V jeho verzi se víla na konci promění v mořskou pěnu. → Andersen ji napsal v roce 1837. V jeho verzi se víla na konci promění v mořskou pěnu a poté se stane dcerou vzduchu. |
| q0325 | Kolik dílů má zatím japonský anime seriál Pokémon? | časově proměnlivý údaj | střední | otázka: Kolik dílů má zatím japonský anime seriál Pokémon? → Kolik dílů má japonský anime seriál Pokémon?<br>odpověď: Přes 1300 → Přes 1 000<br>zajímavost: Seriál má 27 řad a 1336 dílů a natáčí se dál. → V listopadu 2026 uváděla česká Wikipedie 1 336 dílů a seriál se natáčí dál. |
| q0332 | Kdo možná přidal příběh Ali Baba a čtyřicet loupežníků do Tisíce a jedné noci? | nesrozumitelná formulace „kdo možná přidal“ | střední | otázka: Kdo možná přidal příběh Ali Baba a čtyřicet loupežníků do Tisíce a jedné noci? → Díky komu se podle některých badatelů dostal příběh Ali Baba a čtyřicet loupežníků do Tisíce a jedné noci?<br>odpověď: Francouzský orientalista Antoine Galland → Díky Antoinu Gallandovi<br>nabídka: Bratři Grimmové; H. Ch. Andersen; Charles Perrault → Díky bratřím Grimmům; Díky H. Ch. Andersenovi; Díky Charlesi Perraultovi<br>zajímavost: Galland ho podle některých kritiků slyšel od vypravěče z Aleppa. → Francouzský orientalista Galland ho podle některých kritiků slyšel od vypravěče z Aleppa. |
| q0423 | Čí jsou tyto šaty? | rok 1979 v rozporu s ostatními otázkami (1978) | střední | zajímavost: Večernice je hrdinka pohádky Princ a Večernice z roku 1979. → Večernice je hrdinka pohádky Princ a Večernice z roku 1978.<br>rok: 1979 → 1978 |
| q0455 | Která autorka poprvé sepsala (roku 1740) dlouhou verzi pohádky Kráska a zvíře? | rok 1757 je anglický překlad, originál 1756 | střední | zajímavost: Známější zkrácenou verzi pro děti vydala roku 1757 Jeanne-Marie Leprince de Beaumont. → Známější zkrácenou verzi pro děti vydala roku 1756 Jeanne-Marie Leprince de Beaumont. |
| q0456 | Čím byla z povolání Jeanne-Marie Leprince de Beaumont, autorka dětské verze Krásky a zvířete z roku 1757? | rok 1757 → 1756 | střední | otázka: Čím byla z povolání Jeanne-Marie Leprince de Beaumont, autorka dětské verze Krásky a zvířete z roku 1757? → Čím byla z povolání Jeanne-Marie Leprince de Beaumont, autorka dětské verze Krásky a zvířete z roku 1756?<br>zajímavost: Zkrácenou verzi vydala v časopise Le Magasin des enfants. → Zkrácenou verzi vydala v knize Le Magasin des enfants. |
| q0603 | Jaká historická událost stojí podle historiků v pozadí příběhu o Jeníčkovi a Mařence? | tvrzení bez výhrady (výklad části historiků) | střední | otázka: Jaká historická událost stojí podle historiků v pozadí příběhu o Jeníčkovi a Mařence? → Jaká historická událost stojí podle některých historiků v pozadí příběhu o Jeníčkovi a Mařence? |
| q0017 | Jak se jmenuje dívka, se kterou Petr Pan zažívá dobrodružství? | nesrozumitelná věta v zajímavosti | nízká | zajímavost: Wendy se objevila v literární podobě příběhu. Disney natočil kreslený film v roce 1953. → Wendy provází Petra Pana do Země Nezemě. Disney natočil podle příběhu kreslený film v roce 1953. |
| q0040 | Kdo ilustroval knihu Jana Drdy České pohádky (1959)? | rok v závorce bez jednoznačného doložení | nízká | otázka: Kdo ilustroval knihu Jana Drdy České pohádky (1959)? → Kdo ilustroval knihu Jana Drdy České pohádky? |
| q0151 | Který film jako vůbec první získal Oscara za nejlepší celovečerní animovaný film? | nepřesná formulace roku udílení | nízká | zajímavost: Cena se uděluje od roku 2001. → Cena se poprvé udílela za filmy z roku 2001. |
| q0476 | Pod kterým číslem je Sněhurka v Grimmově sbírce (a ve vydání z roku 1812)? | anglický tvar jména | nízká | zajímavost: Rumpelstiltskin má číslo 55. → Rumplcimprcampr má číslo 55. |
| q0478 | Která pohádka nese v Grimmově sbírce číslo 27? | anglický tvar jména | nízká | nabídka: Červená Karkulka; Rumpelstiltskin; Zajíc a ježek → Červená Karkulka; Rumplcimprcampr; Zajíc a ježek |
| q0479 | Pod jakým číslem se Šípková Růženka (Little Brier-Rose) objevila v prvním vydání Grimmových pohádek z roku 1812? | anglický název v závorce | nízká | otázka: Pod jakým číslem se Šípková Růženka (Little Brier-Rose) objevila v prvním vydání Grimmových pohádek z roku 1812? → Pod jakým číslem se Šípková Růženka objevila v prvním vydání Grimmových pohádek z roku 1812? |
| q0487 | Čím je v pohádkách typu ATU 500 (Rumpelstiltskin) poražen tajemný pomocník? | anglický tvar jména | nízká | otázka: Čím je v pohádkách typu ATU 500 (Rumpelstiltskin) poražen tajemný pomocník? → Čím je v pohádkách typu ATU 500 (Rumplcimprcampr) poražen tajemný pomocník? |
| q0510 | Co Grimmové do Rumpelstiltskina doplnili až ve vydání z roku 1857? | anglický tvar jména | nízká | otázka: Co Grimmové do Rumpelstiltskina doplnili až ve vydání z roku 1857? → Co Grimmové do Rumplcimprcampra doplnili až ve vydání z roku 1857? |
| q0511 | Jak se jmenuje anglická verze Rumpelstiltskina ze Suffolku, kterou zapsal Joseph Jacobs roku 1898? | anglický tvar jména | nízká | otázka: Jak se jmenuje anglická verze Rumpelstiltskina ze Suffolku, kterou zapsal Joseph Jacobs roku 1898? → Jak se jmenuje anglická verze Rumplcimprcampra ze Suffolku, kterou zapsal Joseph Jacobs roku 1898? |
| q0544 | Ze které pohádky je tato hláška? | pravopis „Anděl Páně“ | nízká | nabídka: Anděl páně; Nebojsa; Princezna ze mlejna → Anděl Páně; Nebojsa; Princezna ze mlejna |
| q0548 | Přeskupením chemických značek prvků rhenium, draslík, síra a vodík získáte jméno pohádkové postavy. Odkud tato postava pochází? | nevhodné označení v zajímavosti, upravena obtížnost | nízká | zajímavost: Značky S, H, Re a K dají dohromady jméno Shrek, zeleného zelinkáře z bažiny. → Značky S, H, Re a K dají dohromady jméno Shrek, zeleného zlobra z bažiny.<br>obtížnost: 1 → 2 |
| q0552 | Najděte pohádkovou postavu, kterou jsme v souvětí ukryli, a z možností vyberte její osudovou partnerku: „Při prodeji pozemku musel geometr vyměřit každý hektar za nízkou cenu, jakou si kupující předem stanovil v kupní smlouvě.“ | v řešení nebylo vidět skryté jméno | nízká | zajímavost: V souvětí se skrývá jméno Tarzan (hekTAR ZA nízkou). Jeho osudovou partnerkou je Jane. → V souvětí se skrývá jméno Tarzan (hekTAR ZA Nízkou). Jeho osudovou partnerkou je Jane. |
| q0561 | Co spojuje pohádky Dvanáct měsíčků (2012), O vánoční hvězdě (2020) a Klíč svatého Petra (2023)? | nejednotná interpunkce odpovědí | nízká | odpověď: Všechny režíroval Karel Janák. → Všechny režíroval Karel Janák<br>nabídka: Předlohou pro všechny byla díla Boženy Němcové.; Ve všech hrál hlavní roli Marek Adamczyk.; Všechny vznikly na motivy Karla Jaromíra Erbena. → Předlohou pro všechny byla díla Boženy Němcové; Ve všech hrál hlavní roli Marek Adamczyk; Všechny vznikly na motivy Karla Jaromíra Erbena |
| q0575 | Která čínská pohádka z 9. století, zapsaná básníkem Duanem Chengshim, se považuje za jednu z nejstarších verzí Popelky? | gramatická chyba | nízká | zajímavost: Pohádka Ye Xian vyšla v roce 853 ve sbírce Yǒuyáng Zázǔ za dynastie Tchang. Má motivy ztracené střevíčku a potrestané macechy. → Pohádka Ye Xian vyšla v roce 853 ve sbírce Yǒuyáng Zázǔ za dynastie Tchang. Má motivy ztraceného střevíčku a potrestané macechy. |
| q0604 | Jak se jmenuje hrdinka nejstarší doložené čínské verze Popelky, kterou kolem roku 860 zapsal básník Tuan Čcheng-š’? | jiný přepis jména než jinde (Ye Xian) | nízká | odpověď: Jie Sien → Ye Xian |

Ostatní otázky: redakčně bez zjištěné závady.

### Otázky, které vyžadují ověření (ponechány beze změny)
| ID | Co ověřit |
|---|---|
| q0449 | Hláška „Odvolávám, co jsem odvolal…“ a její přiřazení k Pyšné princezně – nepodařilo se potvrdit. |
| q0040 | Rok a počet pohádek v Drdových Českých pohádkách (zdroje se liší 1958/1959). |
| q0030 | Rok 1860 u Tří zlatých vlasů potvrzen jen druhotným zdrojem. |
| q0603, q0610, q0611 | Výkladové (spekulativní) otázky o původu příběhů – zvážit přeformulování nebo zařazení jako zajímavost. |
| bez zdroje | q0452, q0453, q0454, q0455, q0456, q0457, q0458, q0459, q0460, q0603, q0604, q0606, q0607, q0608, q0609, q0610, q0611, q0612, q0613 |

### Doporučení k obsahu (neprovedeno, rozhodnutí je na autorce)
- Otázky o odborných databázích a webech (ATU, stránky D. L. Ashlimana, SurLaLune, Andersenovo centrum) netestují znalost pohádek. Doporučuji je dát do obtížnosti Znalec nebo vyřadit.
- Asi u 90 otázek je správná odpověď nápadně nejdelší a dá se tipnout. Stojí za postupné vyrovnání.
- Zastoupení je nevyvážené: Česko 265 otázek, Afrika 6, Jižní Amerika 3.
- Časově proměnlivé údaje (počty dílů seriálů, počty textů na webech) jednou ročně zkontrolovat.

### Stejná informace ve více otázkách
Obě otázky zůstávají, do jedné hry se ale dostane jen jedna.

| Skupina | Otázky |
|---|---|
| andersen-roky | q0532, q0533 |
| emoji-pu | q0416, q0422 |
| emoji-ratatouille | q0394, q0417 |
| frozen | q0131, q0536 |
| grimm1812 | q0459, q0608 |
| karkulka | q0011, q0605 |
| mulan | q0333, q0614 |
| rhodopis | q0488, q0609 |
| snehurka-macecha | q0499, q0500 |
| yexian | q0489, q0575, q0604 |

### Kategorie
16 kategorií je nově seskupeno do čtyř oblastí (Knihy a autoři; Film a seriály; Lidé, písně a ocenění; Poznávačky a hádanky) a „Všechno dohromady“. Navržených šest skupin jsem nepoužil: „České“ a „světové“ pohádky už rozlišuje mapa, takže by se výběr zdvojoval. Lze vybrat více kategorií najednou.

### Obrázky
| Soubor | Rozměry | Velikost | Otázky | Stav |
|---|---|---|---|---|
| anim1.jpg | 394×228 | 8 kB | q0431 | práva neověřena, nahradit · nízké rozlišení |
| anim2.jpg | 394×228 | 4 kB | q0432 | práva neověřena, nahradit · nízké rozlišení |
| anim3.jpg | 388×228 | 6 kB | q0433 | práva neověřena, nahradit · nízké rozlišení |
| anim4.jpg | 394×228 | 6 kB | q0434 | práva neověřena, nahradit · nízké rozlišení |
| anim5.jpg | 388×228 | 7 kB | q0435 | práva neověřena, nahradit · nízké rozlišení |
| anim6.jpg | 386×228 | 6 kB | q0436 | práva neověřena, nahradit · nízké rozlišení |
| bosana.jpg | 800×580 | 50 kB | q0451 | práva neověřena, nahradit |
| mapa-afriky.jpg | 1312×1199 | 589 kB | mapa | vlastní ilustrace |
| mapa-asie.jpg | 1536×1024 | 602 kB | mapa | vlastní ilustrace |
| mapa-evropy.jpg | 1672×941 | 552 kB | mapa | vlastní ilustrace |
| mapa-jizni-ameriky.jpg | 764×1023 | 370 kB | mapa | vlastní ilustrace |
| mapa-oceanie.jpg | 1536×1024 | 661 kB | mapa | vlastní ilustrace |
| mapa-severni-ameriky.jpg | 765×1023 | 381 kB | mapa | vlastní ilustrace |
| mapa-sveta.jpg | 1536×1024 | 708 kB | mapa | vlastní ilustrace |
| predloha1.jpg | 672×752 | 68 kB | q0614 | práva neověřena, nahradit |
| predloha2.jpg | 670×878 | 90 kB | q0615 | práva neověřena, nahradit |
| predloha3.jpg | 670×609 | 89 kB | q0616 | práva neověřena, nahradit |
| predloha4.jpg | 500×524 | 60 kB | q0617 | práva neověřena, nahradit |
| predloha5.jpg | 602×844 | 87 kB | q0618 | práva neověřena, nahradit |
| predloha6.jpg | 608×744 | 98 kB | q0619 | práva neověřena, nahradit |
| predloha7.jpg | 608×534 | 78 kB | q0620 | práva neověřena, nahradit |
| saty1.jpg | 297×350 | 14 kB | q0423 | práva neověřena, nahradit · nízké rozlišení |
| saty2.jpg | 375×395 | 15 kB | q0424 | práva neověřena, nahradit · nízké rozlišení |
| saty3.jpg | 225×355 | 7 kB | q0425 | práva neověřena, nahradit · nízké rozlišení |
| saty4.jpg | 225×400 | 10 kB | q0426 | práva neověřena, nahradit · nízké rozlišení |
| saty5.jpg | 240×415 | 12 kB | q0427 | práva neověřena, nahradit · nízké rozlišení |
| saty6.jpg | 225×420 | 8 kB | q0428 | práva neověřena, nahradit · nízké rozlišení |
| saty7.jpg | 200×405 | 8 kB | q0429 | práva neověřena, nahradit · nízké rozlišení |
| saty8.jpg | 484×435 | 27 kB | q0430 | práva neověřena, nahradit |
| zaber1.jpg | 800×453 | 28 kB | q0437 | práva neověřena, nahradit |
| zaber2.jpg | 800×459 | 62 kB | q0438 | práva neověřena, nahradit |
| zaber3.jpg | 800×459 | 32 kB | q0439 | práva neověřena, nahradit |
| zaber4.jpg | 800×459 | 32 kB | q0440 | práva neověřena, nahradit |
| zaber5.jpg | 800×459 | 28 kB | q0441 | práva neověřena, nahradit |
| zaber6.jpg | 800×459 | 47 kB | q0442 | práva neověřena, nahradit |
| zaber7.jpg | 800×459 | 34 kB | q0443 | práva neověřena, nahradit |
| zaber8.jpg | 800×459 | 42 kB | q0444 | práva neověřena, nahradit |
| zaber9.jpg | 800×459 | 60 kB | q0445 | práva neověřena, nahradit |

Stejné soubory (duplicity) nenalezeny, žádný obrázek nechybí.

#### Obrázky z Wikimedia Commons (autor a licence podle údajů v databázi, znovu neověřováno)
| Otázka | Soubor na Commons | Autor | Licence |
|---|---|---|---|
| q0001 | Ugly Duckling 2.jpg | Alfred Walter Bayes, Dalziel Brothers | volné dílo |
| q0002 | Edmund Dulac - Princess and pea.jpg | Edmund Dulac | volné dílo |
| q0003 | Emperor Clothes 01.jpg | Vilhelm Pedersen | volné dílo |
| q0004 | Vilhelm Pedersen-Little mermaid.jpg | Vilhelm Pedersen | volné dílo |
| q0005 | Snow Queen 01.jpg | Vilhelm Pedersen | volné dílo |
| q0008 | Bremen, Bremer Stadtmusikanten -- 2021 -- 6358.jpg | Dietmar Rabich | CC BY-SA 4.0 |
| q0009 | Hansel and Gretel Kubel.jpg | Otto Kubel | volné dílo |
| q0010 | Walter Crane - The sleeping Beauty.jpg | Walter Crane | volné dílo |
| q0011 | Little Red Riding Hood c.1862 by Gustave Doré, 01.jpg | Gustave Doré, foto Chris Olszewski | CC BY-SA 4.0 |
| q0012 | Gustave Doré Puss in Boots.jpg | Gustave Doré | volné dílo |
| q0013 | Pinocchio visto da Enrico Mazzanti (1883).jpg | Enrico Mazzanti | volné dílo |
| q0014 | The White Rabbit (Tenniel) - The Nursery Alice (1890) - BL.jpg | John Tenniel | CC0 |
| q0015 | Cheshire Cat Tenniel.png | John Tenniel | volné dílo |
| q0016 | Statue of Peter Pan (1).jpg | Enchufla Con Clave | CC BY-SA 4.0 |
| q0020 | The Wonderful Wizard of Oz, Dorothy gazed thoughtfully at the Scarecrow.jpg | W. W. Denslow | volné dílo |
| q0025 | Kytice - první vydání 1853.jpg | neznámý autor | volné dílo |
| q0052 | Hrad Švihov od východu.jpg | Jiří Strašek | CC BY-SA 4.0 |
| q0053 | Schloss Moritzburg September 2014.jpg | Felix König | CC BY 3.0 |
| q0060 | Telč, Staré Město, nám. U Matky Boží (2017-07-24; 01).jpg | Harold | CC BY-SA 3.0 |
| q0065 | Kokořín, hrad (05).jpg | Palickap | CC BY-SA 4.0 |
| q0066 | Bojnice (Bojnitz) Castle (by Pudelek).jpg | Pudelek | CC BY-SA 3.0 |
| q0079 | Hrad Krakovec, zřícenina hradu (Krakovec).jpg | Zdeňka Bušková | CC BY-SA 3.0 |
| q0084 | Hrad Pernštejn (Pernstein) - by Pudelek.jpg | Pudelek | CC BY-SA 4.0 |
| q0118 | MU KPB 022 Cinderella - Arthur Rackham 2.jpg | Arthur Rackham | volné dílo |
| q0176 | Jičín, Valdická brána - věž (Valdštejnovo náměstí).jpg | Stanislav Dusík | CC BY-SA 4.0 |
| q0180 | Sněžka (Śnieżka, Schneekoppe), Krkonoše mountains 04.jpg | Pudelek | CC BY-SA 4.0 |

### Technika a bezpečnost
Texty se vkládají jako text, ne jako HTML (kromě pevných ikon v kódu), externí odkazy mají rel="noopener noreferrer" a jen protokol http/https. Aplikace nemá účty ani server; úspěchy se ukládají jen v prohlížeči.

## B. Seznam změn

**Opraveno:** otázky v tabulce výše; chybějící země u otázek se nyní zapisuje přímo u otázky (zrušeno přiřazování podle pořadí).

**Přepracováno:** rozdělení na css/ a js/, stálé ID otázek, nový vzhled, úvodní obrazovka, otázka, zpětná vazba a výsledek; mapy ve WebP se stahují až při přiblížení (původní JPG zůstaly).

**Přidáno:** délka hry 5/10/20/nekonečná, vyvážení obtížnosti, přednost neviděným otázkám, medaile a procenta, šňůra, osobní rekordy, odznaky, denní a náhodná výzva, procvičování chyb, ovládání klávesami 1–4, chování při nenačteném obrázku, kontrola databáze (tools/validate.js) a testy logiky.

**Zachováno:** mapy a jejich přiblížení, výběr světadílů a států, medailonové ikony, karta „Spustit kvíz“, zajímavosti, zdroje, opakování chyb.

**Odstraněno:** emoji před textem otázky (údaj v datech zůstal); konfety z emoji nahradily zlaté hvězdy.

**Neprovedeno:** nové typy úloh (řazení děje, vetřelec, silueta, hudba) – vyžadují nový ověřený obsah a u hudby a obrázků licence. PWA (offline) jen jako návrh.

## C. Soubory
index.html, css/styles.css, js/ (data, game, storage, icons, maps, ui), assets/fonts/ (Alegreya a Source Sans 3, licence OFL přiloženy), obrazky/, tools/, docs/. Záloha původní verze: větev zaloha-pred-redesignem.

## D. Testy

Automaticky v prohlížeči Chromium (bez přístupu k internetu):

- 33/33 scénářů prošlo: všechny kategorie, všechny světadíly a 32 voleb států, prázdný výběr a málo otázek, správné a špatné odpovědi, dvojklik, klávesnice, konec hry, opakování chyb, denní a náhodná výzva, smazání úspěchů, chybějící obrázek, vykreslení všech 634 otázek.
- Rozlišení 360×800, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1440×900, 1920×1080: bez vodorovného posuvu, cíle aspoň 24 px.
- axe (WCAG 2.x A/AA, automatická pravidla): úvod, otázka, výsledek a úspěchy bez nálezu.
- 14/14 testů logiky, kontrola databáze bez chyb (20 upozornění: chybějící zdroj nebo země), HTML validace bez chyb.

Nalezeno a opraveno během testů: slovo „null“ pod vysvětlením; zdvojená tlačítka světadílů.

**Netestováno:** skutečný telefon a dotyk, Safari a Firefox, čtečka obrazovky, funkčnost externích odkazů, načítání obrázků z Wikimedia Commons, ruční kontrola kontrastu nápisů na mapě, rychlost na pomalé síti.

## E. Hodnocení (vlastní odhad, ne nezávislé posouzení)

| Oblast | Známka z 10 | Co brání vyššímu hodnocení |
|---|---|---|
| Obsah | 7 | 19 otázek bez zdroje, neověřená místa, nevyvážené regiony |
| UX/UI | 8 | dlouhá úvodní obrazovka, na mobilu velká spodní karta |
| Funkčnost | 9 | nové typy úloh chybí |
| Responzivita | 8 | ověřeno jen emulací |
| Přístupnost | 7 | bez testu čtečkou |
| Technická kvalita | 8 | testy v prohlížeči nejsou součástí repozitáře |
| Herní zážitek | 8 | bez zpětné vazby od hráčů |
