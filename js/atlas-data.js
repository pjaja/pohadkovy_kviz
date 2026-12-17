// Atlas pohádek: tematické sbírky a katalog postav, bytostí, předmětů, míst a autorů.
// Medailonky vycházejí z údajů ověřených u souvisejících otázek; každý má odkaz na zdroj.
(function (root) {
  "use strict";
  // „find“ přiřazuje starší otázky (bez pole t) podle textu otázky a správné odpovědi.
  const COLLECTIONS = [
    { id: "bytosti", emoji: "🐉", name: "Bájná stvoření", find: /\bdra(k|ci|ka)|jednorož|fénix|gryf|mořsk\S* (víl|pann)|vodník|džin|troll|Totoro/i },
    { id: "carodejove", emoji: "🧙", name: "Čarodějnice a kouzelníci", find: /čaroděj|ježibab|Baba Jag|kouzeln(ík|ic)/i },
    { id: "bohove", emoji: "⚡", name: "Bohové a bohyně", find: /\bbůh\b|bohyn|boha\b/i },
    { id: "hrdinove", emoji: "🛡️", name: "Hrdinové a hrdinky", find: /hrdin|Mulan|Momotar|Māui|Héraklé|Odysse/i },
    { id: "predmety", emoji: "🔮", name: "Kouzelné předměty", find: /kouzeln\S* (lamp|prsten|meč|zrcad|koberec|předmět|háč|hrneček|kolovrat)|lamp[au]\b|zrcadl|kolovrat|oříšk|střevíč|vřeten/i },
    { id: "promeny", emoji: "🦢", name: "Proměny a zakletí", find: /zaklet|zaklel|promění|proměn|prokle|kletb/i },
    { id: "zvirata", emoji: "🦊", name: "Pohádková zvířata", find: /\b(vlk|lišk|kocour|havran|pavouk|osel|kůň|koník|medvěd|žáb|kačát|prasát|zajíc)/i },
    { id: "odvaha", emoji: "🔥", name: "Příběhy o odvaze", find: /odvah|statečn|neboj|drak/i },
    { id: "chytrost", emoji: "💡", name: "Příběhy o důvtipu", find: /chytr|mazan|důvtip|přelst|hádank|horákyn/i },
    { id: "vznik", emoji: "🌍", name: "Vznik světa a přírody", find: /stvořil|stvoření světa|potop/i },
    { id: "strasidelne", emoji: "👻", name: "Strašidelné příběhy", find: /strašid|duch\b|Polednic|démon|kostliv/i },
    { id: "film", emoji: "🎬", name: "Pohádky a jejich filmy", find: /film|natočil|Disney/i },
    { id: "dvojice", emoji: "👫", name: "Sourozenci a dvojice", find: /sourozenc|bratr|sestr|Jeníček|dvojčat|Pat a Mat/i },
    { id: "cesty", emoji: "🧭", name: "Cesty a putování", find: /putov|\bcest[au]|vydal[iy]? se|plav[íi]|Sindib/i },
    { id: "pratelstvi", emoji: "🤝", name: "Přátelství a pomoc", find: /kamarád|přítel|přátel|pomáhá|pomůže/i },
    { id: "zvireci_hrdinove", emoji: "🐾", name: "Zvířecí hrdinové", find: /Ferda|Krteček|Maková panenka|Bambi|Babe|Skippy|Mája|Kocour v botách|prasátk/i },
  ];
  const inCollection = (q, id) => (q.t ? q.t.includes(id) : COLLECTIONS.find((c) => c.id === id).find.test(`${q.q} ${q.a}`));

  const W = "https://en.wikipedia.org/wiki/", CS = "https://cs.wikipedia.org/wiki/";
  const KINDS = { postava: "Postava", bytost: "Bájná bytost", predmet: "Kouzelný předmět", misto: "Pohádkové místo", autor: "Autor a sběratel" };
  // [id, druh, emoji, název, světadíl, země nebo oblast, pohádka či okruh, sbírky, popis, zajímavost, hledání otázek, název zdroje, adresa]
  const rows = [
    ["karkulka", "postava", "🧺", "Červená Karkulka", "EU", "Francie, Německo", "Červená Karkulka", "cesty", "Dívka, která cestou k babičce potká vlka.", "Nejstarší psanou verzi má Charles Perrault, nejrozšířenější je od bratří Grimmů.", "Karkulk", "Česká Wikipedie", CS + "Červená_karkulka"],
    ["snehurka", "postava", "🍎", "Sněhurka", "EU", "Německo", "Sněhurka", "promeny", "Princezna, která najde útočiště u trpaslíků.", "Disneyho film z roku 1937 byl prvním celovečerním kresleným filmem studia.", "Sněhurk", "Česká Wikipedie", CS + "Sněhurka"],
    ["popelka", "postava", "👠", "Popelka", "EU", "mnoho zemí", "Popelka", "promeny", "Utlačovaná dívka, kterou nakonec pozná urozený ženich.", "Příběh má stovky variant; k nejstarším patří čínská Ye Xian z 9. století.", "Popelk|Ye Xian", "SurLaLune Fairy Tales", "https://surlalunefairytales.com/oldsite/cinderella/history.html"],
    ["pinocchio", "postava", "🤥", "Pinocchio", "EU", "Itálie", "Pinocchiova dobrodružství", "promeny", "Dřevěný panáček italského spisovatele Carla Collodiho.", "Postavu vytvořil Collodi v roce 1881.", "Pinocch", "Česká Wikipedie", CS + "Pinocchio"],
    ["momotaro", "postava", "🍑", "Momotaró", "AS", "Japonsko", "Momotaró", "hrdinove", "Chlapec narozený z broskve, který se vydá na Ogří ostrov.", "Na cestě ho doprovázejí pes, opice a bažant.", "Momotar", "Česká Wikipedie", CS + "Momotaró"],
    ["opici-kral", "postava", "🐒", "Opičí král Sun Wu-kchung", "AS", "Čína", "Putování na západ", "hrdinove cesty", "Neposedný opičí hrdina čínského románu.", "Zrodil se z kamenného vejce.", "Opičí král|Sun Wu", "Česká Wikipedie", CS + "Sun_Wu-kchung"],
    ["kintaro", "postava", "🪓", "Kintaró", "AS", "Japonsko", "Kintaró", "hrdinove", "Silný chlapec z hory Ašigara.", "V dospělosti nese jméno Sakata no Kintoki.", "Kintar", "Anglická Wikipedie", W + "Kintar%C5%8D"],
    ["anansi", "postava", "🕷️", "Anansi", "AF", "Ghana, Akanové", "Příběhy o Anansim", "chytrost zvirata", "Mazaný pavouk, hrdina příběhů ze západní Afriky a Karibiku.", "Od boha Nyameho získal příběhy.", "Anansi", "Anglická Wikipedie", W + "Anansi"],
    ["maui", "postava", "🎣", "Māui", "OC", "Polynésie", "Příběhy o Māuim", "hrdinove", "Hrdina a šibal polynéských vyprávění.", "Nosí kouzelný rybářský háček.", "Māui|Maui", "Anglická Wikipedie", W + "M%C4%81ui_(mythology)"],
    ["nuwa", "postava", "🐍", "Nüwa", "AS", "Čína", "Čínské mýty", "bohove vznik", "Bohyně, která stvořila lidi ze žlutého jílu.", "Nebe zalátala pětibarevnými kameny.", "Nüw", "Anglická Wikipedie", W + "N%C3%BCwa"],
    ["manco", "postava", "☀️", "Manco Cápac", "SA", "Peru, Inkové", "Incké mýty", "bohove", "Legendární zakladatel města Cusco.", "Místo pro nový domov mu ukázala zlatá hůl.", "Manc", "Anglická Wikipedie", W + "Manco_C%C3%A1pac"],
    ["baba-jaga", "postava", "🧙‍♀️", "Baba Jaga", "EU", "východní Evropa", "Vasilisa Překrásná", "carodejove strasidelne", "Čarodějnice žijící hluboko v lese.", "Létá v moždíři a stopy zametá koštětem.", "Baby? Jag", "Anglická Wikipedie", W + "Baba_Yaga"],
    ["llorona", "postava", "👻", "La Llorona", "NA", "Mexiko a Latinská Amerika", "La Llorona", "strasidelne", "Plačící žena, která se podle legend zjevuje u vody.", "Příbuzný příběh zaznamenal v 16. století Bernardino de Sahagún.", "Llorona", "Anglická Wikipedie", W + "La_Llorona"],
    ["ohnivak", "bytost", "🪶", "Pták Ohnivák", "EU", "východní Evropa", "Pták Ohnivák", "bytosti", "Zářící pták, za kterým se hrdinové vydávají na cestu.", "I jeho vypadlé pero dál svítí.", "Ohnivá|Ohnivé", "Anglická Wikipedie", W + "Firebird_(Slavic_folklore)"],
    ["kitsune", "bytost", "🦊", "Kitsune", "AS", "Japonsko", "Japonské pohádky", "bytosti promeny", "Liška, která umí měnit podobu.", "Může mít až devět ocasů.", "kitsune", "Anglická Wikipedie", W + "Kitsune"],
    ["kumiho", "bytost", "🌙", "Kumiho", "AS", "Korea", "Korejské pohádky", "bytosti promeny strasidelne", "Devítiocasá liška korejských vyprávění.", "Často se mění v krásnou ženu.", "kumiho", "Anglická Wikipedie", W + "Kumiho"],
    ["saci", "bytost", "🌪️", "Saci-Pererê", "SA", "Brazílie", "Brazilský folklor", "bytosti", "Jednonohý šibal s dýmkou a červenou čepičkou.", "Brazílie slaví Den Saciho 31. října.", "Saci", "Anglická Wikipedie", W + "Saci_(Brazilian_folklore)"],
    ["curupira", "bytost", "🌳", "Curupira", "SA", "Brazílie", "Brazilský folklor", "bytosti", "Strážce pralesa.", "Má chodidla obrácená dozadu.", "Curupir", "Anglická Wikipedie", W + "Curupira"],
    ["duhovy-had", "bytost", "🌈", "Duhový had", "OC", "původní obyvatelé Austrálie", "Vyprávění o Duhovém hadovi", "bytosti vznik", "Stvořitelská bytost spojená s vodou a deštěm.", "Různé národy ho znají pod různými jmény; některá vyprávění jsou posvátná.", "Duhov", "Anglická Wikipedie", W + "Rainbow_Serpent"],
    ["adarna", "bytost", "🐦", "Pták Adarna", "AS", "Filipíny", "Ibong Adarna", "bytosti", "Barevný pták s léčivým zpěvem.", "O původu příběhu se badatelé neshodují.", "Adarn", "Anglická Wikipedie", W + "Ibong_Adarna"],
    ["simurg", "bytost", "🦚", "Simurg", "AS", "Írán", "Kniha králů", "bytosti pratelstvi", "Laskavý pták perské tradice.", "Vychoval Zála, kterého otec opustil v horách.", "Simurg", "Anglická Wikipedie", W + "Simurgh"],
    ["trollove", "bytost", "🪨", "Trollové", "EU", "Skandinávie", "Severské pohádky", "bytosti strasidelne", "Bytosti z hor a skal severského folkloru.", "Podle mnoha vyprávění je sluneční světlo promění v kámen.", "troll", "Anglická Wikipedie", W + "Troll"],
    ["krakonos", "bytost", "⛰️", "Krakonoš", "CZ", "Česko", "Krkonošské pohádky", "bytosti", "Bájný duch Krkonoš.", "Chrání hory před chamtivci a pytláky.", "Krakonoš", "Česká Wikipedie", CS + "Krakonoš"],
    ["lampa", "predmet", "🪔", "Kouzelná lampa", "AS", "Tisíc a jedna noc", "Aladin", "predmety", "Lampa, ze které lze vyvolat džina.", "Příběh o Aladinovi do sbírky původně nepatřil.", "lamp", "Česká Wikipedie", CS + "Aladin"],
    ["sampo", "predmet", "⚙️", "Sampo", "EU", "Finsko", "Kalevala", "predmety", "Zázračný předmět přinášející blahobyt.", "Vykoval ho kovář Ilmarinen.", "Sampo", "Anglická Wikipedie", W + "Kalevala"],
    ["hacek", "predmet", "🪝", "Māuiův háček", "OC", "Polynésie", "Příběhy o Māuim", "predmety", "Kouzelný rybářský háček hrdiny Māuiho.", "Podle maorské pověsti jím vylovil Severní ostrov.", "háč", "Te Ara", "https://teara.govt.nz/en/artwork/5982/maui-fishes-up-the-north-island"],
    ["cepicka", "predmet", "🧢", "Saciho čepička", "SA", "Brazílie", "Brazilský folklor", "predmety", "Červená čepička, ve které je Saciho moc.", "Kdo ji vezme, získá nad Sacim vládu.", "čepič", "Anglická Wikipedie", W + "Saci_(Brazilian_folklore)"],
    ["chaloupka", "misto", "🏚️", "Chaloupka na kuřích nožkách", "EU", "východní Evropa", "Vasilisa Překrásná", "carodejove", "Obydlí Baby Jagy v hlubokém lese.", "V mnoha vyprávěních se otáčí.", "kuřích|chaloupka Baby", "Anglická Wikipedie", W + "Baba_Yaga"],
    ["cusco", "misto", "🏔️", "Cusco", "SA", "Peru", "Incké mýty", "cesty", "Město, jehož založení incká tradice spojuje s Mankem Cápacem.", "Kde se zabořila zlatá hůl, měl stát chrám Slunce.", "Cusc", "Anglická Wikipedie", W + "Manco_C%C3%A1pac"],
    ["lohr", "misto", "🪞", "Lohr am Main", "EU", "Německo", "Sněhurka", "predmety", "Město, se kterým místní tradice spojuje předlohu Sněhurky.", "V zámeckém muzeu ukazují zrcadlo z rodinné sklárny.", "Lohr", "Česká Wikipedie", CS + "Sněhurka"],
    ["andersen", "autor", "✒️", "Hans Christian Andersen", "EU", "Dánsko", "Andersenovy pohádky", "", "Dánský autor pohádek (1805–1875).", "Narodil se v Odense.", "Andersen", "Česká Wikipedie", CS + "Hans_Christian_Andersen"],
    ["grimmove", "autor", "📚", "Bratři Grimmové", "EU", "Německo", "Dětské a domácí pohádky", "dvojice", "Jacob a Wilhelm, sběratelé a upravovatelé pohádek.", "Pocházeli z Hanau.", "Grimm", "Česká Wikipedie", CS + "Bratři_Grimmové"],
    ["erben", "autor", "🌸", "Karel Jaromír Erben", "CZ", "Česko", "Kytice", "", "Český básník a sběratel pohádek a písní.", "Kytice poprvé vyšla v roce 1853.", "Erben", "Česká Wikipedie", CS + "Karel_Jaromír_Erben"],
    ["perrault", "autor", "🪶", "Charles Perrault", "EU", "Francie", "Pohádky matky husy", "", "Francouzský autor pohádek ze 17. století.", "Pohádky vydal v roce 1697.", "Perrault", "SurLaLune Fairy Tales", "https://surlalunefairytales.com/oldsite/cinderella/history.html"],
    ["lonnrot", "autor", "📜", "Elias Lönnrot", "EU", "Finsko", "Kalevala", "", "Lékař a jazykovědec, který sestavil Kalevalu.", "Rozšířené vydání z roku 1849 má 50 zpěvů.", "Lönnrot|Kalevala", "Anglická Wikipedie", W + "Kalevala"],
  ];
  const CATALOG = rows.map(([id, kind, emoji, name, r, origin, story, col, text, fact, find, un, u]) => ({ id, kind, emoji, name, r, origin, story, t: col.split(" ").filter(Boolean), text, fact, find: new RegExp(find, "i"), un, u }));
  const related = (entry, questions) => questions.filter((q) => entry.find.test(`${q.q} ${q.a}`));
  // Kartičky, které odemyká správná odpověď na otázku.
  const cardsFor = (q) => CATALOG.filter((e) => e.find.test(`${q.q} ${q.a}`)).map((e) => e.id);

  const api = { COLLECTIONS, inCollection, KINDS, CATALOG, related, cardsFor };
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.Atlas = api;
})(typeof window === "object" ? window : globalThis);
