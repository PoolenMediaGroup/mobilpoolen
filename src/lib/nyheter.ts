// Nyhetsflödet: registret över alla nyheter på /nyheter.
//
// En nyhet är kort (150 till 400 ord), skriven med egna ord och bygger bara på
// källor som går att länka till, i första hand PTS, Konsumentverket, regeringen
// och riksdagen, EU-kommissionen, operatörernas egna pressmeddelanden och vår
// egen prisdata. Varje källa har ett datum.
//
// Lägg till en nyhet genom att lägga en post i NYHETER_OSORTERADE. Den blir då
// synlig på /nyheter, /nyheter/<slug>, i sitemap.xml och i rss.xml.
// Lägg också en rad under "Nyheter" i public/llms.txt.
//
// Nyhetsroboten (schemalagd uppgift, se docs/nyhetsroboten.md) skriver nyheter
// enligt samma regler. Ändra reglerna här och i docs/nyhetsroboten.md samtidigt.
//
// Så länge registret är tomt är /nyheter noindex och står varken i sitemap,
// meny eller llms.txt. Den första nyheten slår på allt automatiskt.
//
// Länkar i brödtexten skrivs [text](/sökväg). Interna sökvägar blir Link,
// adresser som börjar med https:// blir vanliga länkar.
//
// Datumen:
// - handelseIso är dagen källan publicerades. Listan sorteras på den.
// - publiceradIso och uppdateradIso är när Mobilpoolen publicerade och senast
//   ändrade texten. De går in i NewsArticle, sitemap och RSS.

import type { Bildnyckel } from "@/lib/bildbank";

export type NyhetBlock =
  | { typ: "p"; text: string }
  | { typ: "h2"; text: string; id?: string }
  | { typ: "ul"; punkter: string[] };

export type NyhetKalla = {
  /** Vem som publicerat, till exempel "PTS" eller "Telia". */
  utgivare: string;
  /** Titel på dokumentet eller sidan. */
  titel: string;
  url: string;
  /** När källan publicerades eller uppdaterades, i klartext. */
  datum: string;
};

export const NYHET_KATEGORIER = [
  "Priser och villkor",
  "Operatörer",
  "Nät och täckning",
  "Regler och konsument",
  "Tips och råd",
] as const;
export type NyhetKategori = (typeof NYHET_KATEGORIER)[number];

export type NyhetTyp = "nyhet" | "fast" | "tips";

export type Nyhet = {
  slug: string;
  /** Rubriken på sidan (H1). */
  titel: string;
  /** Kort rubrik till <title>. Högst 46 tecken, så att " | Mobilpoolen" ryms inom 60. */
  seoTitel: string;
  /** Ingressen. Visas överst och används som meta description, högst 155 tecken. */
  ingress: string;
  /** Avsändaren som visas i listan bredvid datumet, till exempel "PTS". */
  avsandare: string;
  kategori: NyhetKategori;
  /**
   * Foto ur bildbanken (src/lib/bildbank.ts). Saknas det visas bara nyckeltalet
   * på en indigo bakgrund. Samma bild ska inte användas på två nyheter i rad.
   */
  bild?: Bildnyckel;
  /** Den viktigaste siffran i nyheten, visas stort på kortet. */
  nyckeltal: { varde: string; text: string };
  handelseIso: string;
  publiceradIso: string;
  uppdateradIso: string;
  /**
   * Vilken sorts artikel det är. Styr taket i tests/nyhetstak.test.ts.
   * "nyhet" (standard): något som hänt, med källa. "fast": ett återkommande
   * dataformat, högst ett per format och månad. "tips": säsongstips med
   * datumkrok, högst ett per vecka. Se docs/nyhetsroboten.md.
   */
  typ?: NyhetTyp;
  innehall: NyhetBlock[];
  kallor: NyhetKalla[];
  /** Våra egna sidor som hör ihop med nyheten, 2 till 4 stycken. */
  relaterat: { href: string; label: string }[];
};

const NYHETER_OSORTERADE: Nyhet[] = [
  {
    slug: "telia-stoppade-bedragerisamtal-2026",
    titel: "Telia stoppade 34 miljoner misstänkta bedrägerisamtal 2026, 63 procent färre än 2025",
    seoTitel: "Telia stoppade 34 miljoner bluffsamtal 2026",
    ingress:
      "Telia stoppade 34,3 miljoner misstänkta bedrägerisamtal 2026, närmare 63 procent färre än året före. Omkring 60 procent kom från utländska nummer.",
    avsandare: "Telia",
    kategori: "Operatörer",
    typ: "nyhet",
    bild: "mobil-varldskarta",
    nyckeltal: {
      varde: "34,3 milj.",
      text: "misstänkta bedrägerisamtal stoppade Telia under 2026",
    },
    handelseIso: "2026-12-31",
    publiceradIso: "2027-01-02",
    uppdateradIso: "2027-01-02",
    innehall: [
      {
        typ: "p",
        text: "Bedrägerisamtalen i Telias nät minskade kraftigt under 2026. Det skriver Telia i ett pressmeddelande den 31 december 2026. Även de bedrägerier som lyckas blev färre under hösten, enligt uppgifter från polisen som Telia hänvisar till.",
      },
      { typ: "h2", text: "Det här är klart" },
      {
        typ: "ul",
        punkter: [
          "13,1 miljoner av de stoppade samtalen hade ett förfalskat nummer på displayen, så kallad spoofing.",
          "21,2 miljoner använde andra metoder. Dit hör wangiri, där bedragaren ringer och lägger på för att du ska ringa tillbaka till ett dyrt nummer, och robotsamtal med inspelade röster.",
          "Antalet fullbordade telefonbedrägerier minskade under hösten från drygt 160 till omkring 80 i veckan, skrev polisen den 11 december 2026. Försöken är dock fortfarande många.",
          "Mer än 2 000 telefonnummer blockerades under oktober och november, i samarbete mellan polisen och operatörerna.",
          "Telia skriver att minskningen inte betyder att bedragarna har gett upp. Under 2027 följer bolaget hur AI och automatisering används för att göra försöken svårare att upptäcka.",
        ],
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Siffrorna gäller bara samtal som Telia har stoppat. De visar inte hur många bluffsamtal som kom fram, och inte hur det ser ut hos andra operatörer. Sedan den 1 augusti 2026 ska alla operatörer enligt lag stoppa samtal och sms som kan antas vara bedrägerier, så kravet gäller även om du har en annan operatör än Telia.",
      },
      {
        typ: "p",
        text: "Använd aldrig BankID eller bankdosa för att någon som ringer ber dig. Är du osäker, lägg på och ring tillbaka på ett nummer du själv har letat upp. Lita inte på den som ringer bara för att personen känner till uppgifter om dig. Det är tre av Telias egna råd. Har du Telia privat kan du också [spärra alla samtal från utländska nummer](/nyheter/telia-utlandssparr-inkommande-samtal). Vad du gör om du redan har blivit lurad står i [guiden om bluffsamtal, bluff-sms och SIM-kapning](/guider/bedrageri-sim-swap-och-bluffsamtal).",
      },
    ],
    kallor: [
      {
        utgivare: "Telia",
        titel:
          "Bedrägerisamtalen minskade kraftigt 2026: strax över 34 miljoner misstänkta samtal stoppade av Telia",
        url: "https://press.telia.se/pressreleases/bedraegerisamtalen-minskade-kraftigt-2026-strax-oever-34-miljoner-misstaenkta-samtal-stoppade-av-telia-3491457",
        datum: "31 december 2026",
      },
      {
        utgivare: "Polisen",
        titel: "30 gripna och 2000 blockerade nummer i nationell operation mot bedrägerier",
        url: "https://polisen.se/aktuellt/nyheter/nationell/2026/december/30-gripna-och-2000-blockerade-nummer-i-nationell-operation-mot-bedragerier/",
        datum: "11 december 2026",
      },
      {
        utgivare: "Riksdagen",
        titel: "Lagen (2022:482) om elektronisk kommunikation, 4 kap. 12 §",
        url: "https://data.riksdagen.se/dokument/sfs-2022-482.html",
        datum: "läst 2 januari 2027",
      },
      {
        utgivare: "Riksdagen",
        titel: "Betänkande 2025/26:TU17, beslutat 11 juni 2026",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/_hd01tu17/",
        datum: "läst 2 januari 2027",
      },
    ],
    relaterat: [
      {
        href: "/guider/bedrageri-sim-swap-och-bluffsamtal",
        label: "Bluffsamtal, bluff-sms och SIM-kapning",
      },
      { href: "/operatorer/telia", label: "Telia: priser och villkor" },
      { href: "/guider/ringa-utomlands-billigt", label: "Ringa utomlands billigt" },
    ],
  },
  {
    slug: "telenor-uppdaterar-abonnemang-nummerkoll-2026",
    titel: "Telenor uppdaterar Obegränsat Plus: skärmförsäkringen försvinner",
    seoTitel: "Telenor tar bort skärmförsäkring",
    ingress:
      "Telenor uppdaterar befintliga Obegränsat Plus. Skärmförsäkringen försvinner, medan 30 GB mobilt bredband och tjänsten Nummerkoll tillkommer.",
    avsandare: "Telenor",
    kategori: "Operatörer",
    typ: "nyhet",
    bild: "mobil-sprucken-skarm",
    nyckeltal: {
      varde: "30 GB",
      text: "mobilt bredband ingår när Telenor uppdaterar Obegränsat Plus",
    },
    handelseIso: "2026-11-18",
    publiceradIso: "2026-12-15",
    uppdateradIso: "2026-12-15",
    innehall: [
      {
        typ: "p",
        text: "”Snart uppdateras ditt abonnemang” skriver Telenor på en informationssida till befintliga mobilkunder, senast uppdaterad den 18 november 2026. Två tjänster tas bort och tre tillkommer. Att det gäller Obegränsat Plus framgår av sidans adress.",
      },
      { typ: "h2", text: "Det här försvinner" },
      {
        typ: "ul",
        punkter: [
          "Skärmförsäkringen ingår inte längre. Den har gällt dig som tecknade Obegränsat Plus före den 26 maj 2026 tillsammans med en ny mobil på delbetalning, så länge du betalar av mobilen.",
          "Hjälp vid nätkränkning ingår inte längre. Vill du ha kvar hjälpen hänvisar Telenor till tilläggstjänsten Surfa Säkert, som kostar 59 kr/mån den 15 december 2026.",
        ],
      },
      { typ: "h2", text: "Det här tillkommer" },
      {
        typ: "ul",
        punkter: [
          "Nummerkoll, som varnar på skärmen för misstänkta bedrägerisamtal och visar när ett samtal kommer från utlandet. Tjänsten aktiveras automatiskt.",
          "Ett mobilt bredband med 30 GB surf utan extra kostnad. Du beställer det själv, och Telenor skickar sms om hur du gör.",
          "10 timmars samtal i månaden från Sverige till länder inom EU/EES.",
        ],
      },
      { typ: "h2", text: "Det här framgår inte" },
      {
        typ: "p",
        text: "Sidan anger inget datum för när abonnemangen uppdateras och nämner inget om månadspriset. Den säger inte heller vad som händer med Säkerhetspaket Plus, med bland annat en försäkring mot ID-stöld, som ingår i Obegränsat Plus tecknat före den 26 maj 2026. Rabatter du redan har blir kvar enligt avtal.",
      },
      {
        typ: "p",
        text: "På en annan informationssida, uppdaterad samma dag, skriver Telenor bara att Nummerkoll tillkommer och att hjälp vid nätkränkning försvinner. Där står inte vilka abonnemang som berörs.",
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Får du ett besked från Telenor: spara det och notera datumet. Utan bindningstid får du enligt Telenor säga upp avtalet i upp till tre månader från att du fick informationen. Har du bindningstid skriver Telenor att du kan avsluta när den har gått ut. Har du delbetalning kvar får du en slutfaktura för mobilen. Lagen om elektronisk kommunikation ger rätt att säga upp utan ytterligare kostnad inom tre månader från beskedet när en operatör ändrar avtalet, men inte om ändringen enbart är till din fördel. Fråga Telenor vad som gäller för just ditt avtal om du är bunden och inte vill ha de nya villkoren. Reglerna går vi igenom i [guiden om ändrade villkor och prishöjningar](/guider/prishojning-mobilabonnemang).",
      },
      {
        typ: "p",
        text: "Har du skärmförsäkringen i dag: kontrollera också om din hemförsäkring täcker en trasig skärm. Vill du byta visar [jämförelsen](/) vad andra abonnemang med obegränsad surf kostar.",
      },
    ],
    kallor: [
      {
        utgivare: "Telenor",
        titel: "Uppdaterat abonnemang",
        url: "https://www.telenor.se/cvm/2026/uppdaterat-abonnemang-obeg-plus/",
        datum: "uppdaterad 18 november 2026, läst 15 december 2026",
      },
      {
        utgivare: "Telenor",
        titel: "Uppdaterat abonnemang (sidan utan skärmförsäkring)",
        url: "https://www.telenor.se/cvm/2026/uppdaterat-abonnemang/",
        datum: "uppdaterad 18 november 2026, läst 15 december 2026",
      },
      {
        utgivare: "Telenor",
        titel: "Skärmförsäkring",
        url: "https://www.telenor.se/sakerhet/skarmforsakring/",
        datum: "läst 15 december 2026",
      },
      {
        utgivare: "Telenor",
        titel: "Hjälp vid nätkränkning och Säkerhetspaket Plus",
        url: "https://www.telenor.se/support/mobiltelefoni/abonnemang/sakerhetstjanster/hjalp-vid-natkrankning/",
        datum: "läst 15 december 2026",
      },
      {
        utgivare: "Telenor",
        titel: "Surfa Säkert",
        url: "https://www.telenor.se/sakerhet/surfasakert/",
        datum: "läst 15 december 2026",
      },
      {
        utgivare: "Telenor",
        titel: "Nummerkoll",
        url: "https://www.telenor.se/sakerhet/nummerkoll/",
        datum: "läst 15 december 2026",
      },
      {
        utgivare: "Riksdagen",
        titel: "Lagen (2022:482) om elektronisk kommunikation, 12 kap. 12 §",
        url: "https://data.riksdagen.se/dokument/sfs-2022-482.html",
        datum: "läst 15 december 2026",
      },
    ],
    relaterat: [
      { href: "/guider/prishojning-mobilabonnemang", label: "Prishöjning och ändrade villkor" },
      { href: "/operatorer/telenor", label: "Telenor: priser och villkor" },
      { href: "/saga-upp/telenor", label: "Säga upp Telenor" },
    ],
  },
  {
    slug: "mobilpriserna-december-2026",
    titel: "Mobilpriserna i december 2026: 20 till 60 GB 19 kr billigare i median",
    seoTitel: "Mobilpriserna i december 2026",
    ingress:
      "Medianpriset för 20 till 60 GB sjönk från 238 till 219 kr/mån första året i december. My Beat har lägre priser i 24 månader, upp till 150 kr mindre.",
    avsandare: "Mobilpoolen",
    kategori: "Priser och villkor",
    typ: "fast",
    bild: "prislapp-kraftpapper",
    nyckeltal: {
      varde: "219 kr",
      text: "median per månad första året för 20 till 60 GB i december",
    },
    handelseIso: "2026-12-31",
    publiceradIso: "2027-01-01",
    uppdateradIso: "2027-01-01",
    innehall: [
      {
        typ: "p",
        text: "Black Week tog slut, men julkampanjerna höll priserna nere i december. Mobilpoolens [prisindex](/prisindex) räknar snittpriset per månad första året, med kampanjpris och startavgift, för 89 abonnemang från 15 operatörer som alla privatpersoner kan teckna. Decembers siffror är kontrollerade 31 december, novembers 30 november.",
      },
      { typ: "h2", text: "Det här ändrades i december" },
      {
        typ: "ul",
        punkter: [
          "20 till 60 GB: 219 kr/mån i median, 19 kr lägre än i november (238 kr). Det billigaste abonnemanget på den nivån kostade 109 kr/mån första året, mot 139 kr.",
          "5 till 15 GB: 145 kr/mån, 2 kr lägre. Det billigaste kostade 59 kr/mån första året, mot 76 kr.",
          "50 till 150 GB och 100 till 300 GB: 290 kr/mån, 5 kr högre än i november (285 kr). Obegränsad surf: 429 kr, 2 kr högre.",
          "1 till 3 GB (109,50 kr) och 10 till 30 GB (199 kr) var oförändrade.",
          "Andelen abonnemang med kampanjpris steg från 58,4 till 59,6 procent. När kampanjen tar slut höjs priset med 130 kr/mån i median, mot 180 kr i november.",
        ],
      },
      { typ: "h2", text: "Prisändringar i december" },
      {
        typ: "ul",
        punkter: [
          "My Beats decembererbjudande: 8 kr/mån de två första månaderna och sedan lägre priser i 24 månader. Efter en justering 18 december är de 125 kr för 5 GB (var 225), 204 kr för 15 GB (var 324), 254 kr för 35 GB (var 354) och 309 kr för Fri Surf (var 459). Vad priset blir efter 24 månader framgår inte.",
          "Vår logg visar också 114 ändrade kampanjpriser och 62 ändrade kampanjlängder på privatabonnemang hos tio operatörer.",
          "Telia Mobil Obegränsad med 24 månaders bindningstid kom tillbaka 15 december (449 kr/mån i 12 månader, sedan 499 kr). Telenor 10 GB med 24 månaders bindningstid lades till 1 december och togs bort 4 december. Tele2:s Seniorabonnemang 5 GB (65+) togs bort 31 december.",
          "Företag: ordinarie pris för Tre Företag Obegränsad är 349 kr/mån exkl. moms (var 249 i datan, 3 december). Med 24 månaders bindningstid kostar det 299 kr i 24 månader.",
        ],
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Flera kampanjer har ett slutdatum i januari. Comviqs rabatt på 50 procent gäller till och med 18 januari 2027 och Fellos mellandagsrea till och med 3 januari. Har du tecknat ett kampanjpris: se efter vad du betalar när kampanjen är slut. Jämför snittpriset första året i [jämförelsen](/) och se [kampanjerna just nu](/kampanjer).",
      },
    ],
    kallor: [
      {
        utgivare: "Mobilpoolen",
        titel: "Prisindex för mobilabonnemang",
        url: "https://mobilpoolen.se/prisindex",
        datum: "kontrollerad 30 november och 31 december 2026",
      },
      {
        utgivare: "My Beat",
        titel: "Abonnemang",
        url: "https://mybeat.se/abonnemang",
        datum: "kontrollerad 15 och 18 december 2026",
      },
      {
        utgivare: "Comviq",
        titel: "Mobilabonnemang",
        url: "https://www.comviq.se/mobilabonnemang",
        datum: "kontrollerad 31 december 2026",
      },
      {
        utgivare: "Fello",
        titel: "Mobilabonnemang",
        url: "https://www.fello.se/mobilabonnemang/",
        datum: "kontrollerad 31 december 2026",
      },
    ],
    relaterat: [
      { href: "/prisindex", label: "Prisindex för mobilabonnemang" },
      { href: "/kampanjer", label: "Kampanjer just nu" },
      { href: "/operatorer/mybeat", label: "My Beat: priser och villkor" },
      { href: "/guider/kampanjpris-efter-kampanjen", label: "När kampanjpriset tar slut" },
    ],
  },
  {
    slug: "hallon-slipper-visa-kundtjanstens-telefonnummer",
    titel:
      "Hallon slipper visa kundtjänstens telefonnummer, men chattboten får inte säga att det inte går att ringa",
    seoTitel: "Hallon slipper visa kundtjänstens nummer",
    ingress:
      "Domstolen gav Hallon rätt mot KO: numret räcker i förköpsinformationen. Men chattboten får inte säga att det inte går att ringa, vid vite 500 000 kr.",
    avsandare: "Konsumentverket",
    kategori: "Regler och konsument",
    typ: "nyhet",
    bild: "svart-telefon-fingerskiva",
    nyckeltal: {
      varde: "500 000 kr",
      text: "i vite om Hallons chattbot säger att kundtjänsten inte går att ringa",
    },
    handelseIso: "2026-12-29",
    publiceradIso: "2026-12-31",
    uppdateradIso: "2026-12-31",
    innehall: [
      {
        typ: "p",
        text: "Hallon behöver inte visa telefonnumret till kundtjänst under sina kontaktuppgifter. Det har Patent- och marknadsöverdomstolen kommit fram till i målet mellan Konsumentombudsmannen (KO) och HI3G Access AB, som säljer Hallon. Konsumentverket berättade om domen den 29 december 2026.",
      },
      { typ: "h2", text: "Det här är klart" },
      {
        typ: "ul",
        punkter: [
          "KO ansåg att Hallon vilseledde kunderna genom att inte visa telefonnumret till kundtjänst. Både Patent- och marknadsdomstolen och Patent- och marknadsöverdomstolen gav Hallon rätt i den delen.",
          "Enligt Patent- och marknadsöverdomstolen räcker det att numret finns i informationen kunden får före köpet, och att kunderna kan nå Hallon via chatt och e-post.",
          "Hallons chattbot får inte svara att det inte går att ringa kundtjänsten. Förbudet gäller vid ett vite på 500 000 kronor, trots att Hallon redan hade slutat med det.",
          "Domstolen var inte enig. En av domarna ansåg, som KO, att numret borde synas under kontaktuppgifterna.",
          "Diarienumret hos Konsumentverket är 2023/1148.",
        ],
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Domen ändrar inte Hallons priser eller villkor. Vill du ringa Hallons kundtjänst ska numret enligt domstolen finnas i avtalsvillkoren eller informationen du fick när du tecknade abonnemanget. Om en chattbot säger att det inte går att ringa, gäller förbudet. Vill du klaga på din operatör finns stegen i [guiden om att klaga på operatören](/guider/klaga-pa-operatoren). Hur du når kundtjänsten kan vara värt att jämföra innan du väljer abonnemang i [jämförelsen](/).",
      },
    ],
    kallor: [
      {
        utgivare: "Konsumentverket",
        titel: "Hallon slipper visa telefonnummer till kundtjänst",
        url: "https://www.konsumentverket.se/nyhet/hallon-slipper-visa-telefonnummer-till-kundtjanst/",
        datum: "29 december 2026",
      },
      {
        utgivare: "Konsumentverket",
        titel: "Dom i målet KO - Hallon (HI3G Access AB) i PMÖD",
        url: "https://www.konsumentverket.se/dom/dom-i-malet-ko-hallon-hi3g-access-ab-i-pmod/",
        datum: "29 december 2026",
      },
    ],
    relaterat: [
      { href: "/operatorer/hallon", label: "Hallon: priser och villkor" },
      { href: "/guider/klaga-pa-operatoren", label: "Så klagar du på operatören" },
      { href: "/saga-upp/hallon", label: "Säga upp Hallon" },
    ],
  },
  {
    slug: "tele2-sanktionsavgift-skyddade-personuppgifter",
    titel: "Domstol: Tele2 ska betala 8,1 miljoner för röjda skyddade personuppgifter",
    seoTitel: "Tele2 ska betala 8,1 miljoner, säger domstol",
    ingress:
      "Förvaltningsrätten fastställer PTS avgift på 8,1 miljoner kr. Tele2 lämnade ut uppgifter om 1 348 kunder med skyddad folkbokföring, de flesta hos Comviq.",
    avsandare: "Förvaltningsrätten",
    kategori: "Regler och konsument",
    typ: "nyhet",
    bild: "hanglas-tangentbord",
    nyckeltal: {
      varde: "8,1 mkr",
      text: "i sanktionsavgift för Tele2, fastställd av förvaltningsrätten",
    },
    handelseIso: "2026-12-22",
    publiceradIso: "2026-12-26",
    uppdateradIso: "2026-12-26",
    innehall: [
      {
        typ: "p",
        text: "Förvaltningsrätten i Stockholm har den 22 december 2026 fastställt den sanktionsavgift på 8,1 miljoner kronor som PTS beslutade om i december 2025, enligt Dagens Juridik. Tele2 Sverige AB hade överklagat. Domstolen anser att avgiften är proportionerlig med hänsyn till hur allvarlig incidenten var.",
      },
      { typ: "h2", text: "Det här hände enligt PTS" },
      {
        typ: "ul",
        punkter: [
          "Tele2 lämnade ut namn, mobilnummer och en postadress för 1 348 kunder med skyddad folkbokföring till tre företag som driver nummerupplysning. För 38 av dem var det den tidigare folkbokföringsadressen. En del av uppgifterna gick att söka fram på företagens webbplatser.",
          "1 229 av kunderna hade Comviq och 119 hade Tele2. Beslutet gäller Tele2 Sverige AB, som också säljer Comviq.",
          "Orsaken var ett fel i programvaran när kunduppgifterna flyttades till ett nytt kundsystem. Utlämningen började som tidigast i maj 2024 och pågick tills Tele2 upptäckte felet i februari 2025.",
          "Tele2 skickade sms till de berörda kunderna den 8 februari 2025. Enligt PTS saknade beskedet uppgift om när incidenten skett och vilka följder den troligen fick.",
          "PTS beslutade den 2 december 2025 att Tele2 brustit mot PTS säkerhetsföreskrifter och EU:s regler om hur kunderna ska underrättas, bland annat genom brister i riskanalysen och i skyddet av uppgifterna.",
        ],
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Domen ändrar inte priser eller villkor hos [Comviq](/operatorer/comviq) eller [Tele2](/operatorer/tele2). De 1 348 kunder som berördes fick ett sms från Tele2 i februari 2025. Från den 1 januari 2027 ligger PTS tillsyn över operatörerna hos [Digitaliseringsmyndigheten](/nyheter/pts-blir-digitaliseringsmyndigheten-2027), som PTS och Digg slås ihop till.",
      },
    ],
    kallor: [
      {
        utgivare: "Dagens Juridik",
        titel: "Mångmiljonsanktion för teleoperatören, delade skyddade personuppgifter",
        url: "https://www.dagensjuridik.se/nyheter/miljonsanktion-for-teleoperatoren-delade-skyddade-personuppgifter/",
        datum: "22 december 2026",
      },
      {
        utgivare: "PTS",
        titel: "Beslut om sanktionsavgift, Tele2 Sverige AB (dnr 25-5000)",
        url: "https://pts.se/contentassets/40503d5045344412ae1469fa88e36420/beslut-om-sanktionsavgift-dnr-25-5000_.pdf",
        datum: "2 december 2025",
      },
    ],
    relaterat: [
      { href: "/operatorer/comviq", label: "Comviq: priser och villkor" },
      { href: "/operatorer/tele2", label: "Tele2: priser och villkor" },
      {
        href: "/nyheter/pts-blir-digitaliseringsmyndigheten-2027",
        label: "PTS blir Digitaliseringsmyndigheten",
      },
    ],
  },
  {
    slug: "telia-hojer-bredband-via-5g-februari-2027",
    titel: "Telia höjer priset på Bredband via 5G med 50 kronor i månaden",
    seoTitel: "Telia höjer Bredband via 5G 1 februari",
    ingress:
      "Den 1 februari 2027 höjer Telia priset på Bredband via 5G med 50 kr/mån. Ordinarie pris är nu 399 kr/mån. Telias mobila bredband med SIM-kort nämns inte.",
    avsandare: "Telia",
    kategori: "Priser och villkor",
    typ: "nyhet",
    bild: "roda-hus-sno",
    nyckeltal: { varde: "+50 kr/mån", text: "på Telias Bredband via 5G från den 1 februari 2027" },
    handelseIso: "2026-12-16",
    publiceradIso: "2026-12-17",
    uppdateradIso: "2026-12-17",
    innehall: [
      {
        typ: "p",
        text: "Bredband via 5G är Telias bredband för hemmet som går över mobilnätet, med en fast router i bostaden. Tjänsten hette tidigare Mobilt bredband Hemma. Höjningen står i en mening på Telias sidor för Bredband via 5G och mobilt bredband. Vi såg den första gången i vår priskontroll den 16 december 2026, och den står kvar den 17 december.",
      },
      { typ: "h2", text: "Det här är klart" },
      {
        typ: "ul",
        punkter: [
          "Priset på Bredband via 5G höjs med 50 kr/mån från och med den 1 februari 2027.",
          "Ordinarie pris är i dag 399 kr/mån. Med 50 kronor till blir det 449 kr/mån.",
          "Just nu har Telia ett julerbjudande från 249 kr/mån i 24 månader, med 24 månaders bindningstid.",
        ],
      },
      { typ: "h2", text: "Det här framgår inte" },
      {
        typ: "p",
        text: "Telia skriver inte om höjningen även gäller dig som har tjänsten i dag, om julpriset 249 kr/mån påverkas eller om paketen med tv blir dyrare. På Telias sida för mobilt bredband står höjningen bara vid Bredband via 5G. Vid abonnemangen med SIM-kort, till exempel 40 GB för 239 kr/mån, finns ingen uppgift om höjt pris.",
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Har du redan Bredband via 5G ska Telia ge dig besked minst en månad innan ett högre pris börjar gälla för ditt avtal. Beskedet ska komma på ett sätt som går att spara, till exempel i ett mejl. Från beskedet har du tre månader på dig att säga upp avtalet utan extra kostnad, även om du har bindningstid kvar. Det följer av lagen om elektronisk kommunikation, och [guiden om prishöjning](/guider/prishojning-mobilabonnemang) visar hur du gör.",
      },
      {
        typ: "p",
        text: "Tänker du teckna julerbjudandet: fråga Telia om 249 kr/mån gäller alla 24 månader, även efter den 1 februari, och be om svaret skriftligt. På sidan om [mobilt bredband](/mobilt-bredband) kan du jämföra med vad andra operatörer tar för bredband över mobilnätet.",
      },
    ],
    kallor: [
      {
        utgivare: "Telia",
        titel: "Bredband via 5G",
        url: "https://www.telia.se/bredband/bredband-via-5g",
        datum: "läst 17 december 2026",
      },
      {
        utgivare: "Telia",
        titel: "Mobilt bredband",
        url: "https://www.telia.se/bredband/mobilt-bredband",
        datum: "läst 16 december 2026",
      },
      {
        utgivare: "Riksdagen",
        titel: "Lagen (2022:482) om elektronisk kommunikation, 7 kap. 12 §",
        url: "https://data.riksdagen.se/dokument/sfs-2022-482.html",
        datum: "läst 17 december 2026",
      },
    ],
    relaterat: [
      { href: "/mobilt-bredband", label: "Mobilt bredband: priser och villkor" },
      { href: "/guider/prishojning-mobilabonnemang", label: "Prishöjning och ändrade villkor" },
      { href: "/operatorer/telia", label: "Telia: priser och villkor" },
    ],
  },
  {
    slug: "pts-blir-digitaliseringsmyndigheten-2027",
    titel: "PTS går upp i ny myndighet vid årsskiftet och Bredbandskartan stängs tillfälligt",
    seoTitel: "PTS blir Digitaliseringsmyndigheten 2027",
    ingress:
      "Den 1 januari 2027 går PTS och Digg ihop till Digitaliseringsmyndigheten. Bredbandskartan stängs den 29 december och väntas öppna igen 12 januari.",
    avsandare: "PTS",
    kategori: "Regler och konsument",
    typ: "nyhet",
    bild: "sandartorn-vinter",
    nyckeltal: {
      varde: "29 dec",
      text: "stängs Bredbandskartan, som beräknas öppna igen den 12 januari",
    },
    handelseIso: "2026-12-02",
    publiceradIso: "2026-12-16",
    uppdateradIso: "2026-12-16",
    innehall: [
      {
        typ: "p",
        text: "Post- och telestyrelsen, PTS, har tillsyn över att mobiloperatörerna följer lagen om elektronisk kommunikation. Vid årsskiftet slås PTS ihop med Digg, Myndigheten för digital förvaltning. Den nya myndigheten heter Digitaliseringsmyndigheten och får ett samlat ansvar för post och elektronisk kommunikation. Under bytet stänger PTS flera e-tjänster, bland annat Bredbandskartan.",
      },
      { typ: "h2", text: "Det här är klart" },
      {
        typ: "ul",
        punkter: [
          "Bredbandskartan och flera andra e-tjänster stängs den 29 december 2026 för planerat underhåll. De beräknas vara öppna igen den 12 januari 2027.",
          "Den nya webbplatsen digitaliseringsmyndigheten.se öppnar den 1 januari 2027. Sidorna på pts.se finns kvar under en övergångsperiod.",
          "E-postadressen blir dmy@dmy.se från den 1 januari. Till och med den 31 december gäller pts@pts.se.",
          "Telefonnumret till växeln är detsamma som i dag, 08-678 55 00.",
        ],
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "PTS kartlägger mobiltäckning och bredband varje år och hänvisar till Bredbandskartan för att se uppgifterna på karta. Ska du flytta och vill se vad som finns i området gör du det före den 29 december. Kartläggningen visar inte mobiltäckningen per operatör. Inför ett operatörsbyte är det i stället operatörernas egna täckningskartor du ska titta på, och det är också PTS råd. I guiden om [bästa täckningen](/guider/basta-tackning-sverige) ser du hur näten skiljer sig åt.",
      },
      {
        typ: "p",
        text: "Är du missnöjd med din operatör vänder du dig först till operatören, precis som i dag. PTS löser inte tvister mellan operatörer och enskilda kunder, utan hänvisar vidare till Telekområdgivarna, Konsumentverket och kommunens konsumentvägledare. Misstänker du att en operatör bryter mot lagen om elektronisk kommunikation kan du höra av dig till PTS, och från årsskiftet till Digitaliseringsmyndigheten. Så går du till väga steg för steg: [klaga på operatören](/guider/klaga-pa-operatoren).",
      },
    ],
    kallor: [
      {
        utgivare: "PTS",
        titel: "Från PTS till Digitaliseringsmyndigheten, praktisk information",
        url: "https://pts.se/om-oss/fran-pts-till-digitaliseringsmyndigheten--praktisk-information/",
        datum: "uppdaterad 30 oktober 2026, läst 16 december 2026",
      },
      {
        utgivare: "Digg",
        titel: "Snart blir vi Digitaliseringsmyndigheten, så kontaktar du oss efter årsskiftet",
        url: "https://www.digg.se/om-oss/nyheter/ovriga-nyheter-fran-digg/nyheter/2026-12-02-snart-blir-vi-digitaliseringsmyndigheten---sa-kontaktar-du-oss-efter-arsskiftet",
        datum: "2 december 2026",
      },
      {
        utgivare: "PTS",
        titel: "Bredband och telefoni, kontakt",
        url: "https://pts.se/kontakt/bredband-och-telefoni/",
        datum: "läst 16 december 2026",
      },
      {
        utgivare: "PTS",
        titel: "Mobiltäckning",
        url: "https://pts.se/internet-och-telefoni/mobiltackning/",
        datum: "uppdaterad 9 januari 2025, läst 16 december 2026",
      },
      {
        utgivare: "PTS",
        titel: "PTS Mobiltäcknings- och bredbandskartläggning",
        url: "https://pts.se/internet-och-telefoni/bredband/pts-mobiltacknings--och-bredbandskartlaggning/",
        datum: "läst 16 december 2026",
      },
    ],
    relaterat: [
      { href: "/guider/basta-tackning-sverige", label: "Bästa täckningen i Sverige" },
      { href: "/guider/klaga-pa-operatoren", label: "Klaga på operatören" },
      { href: "/nat", label: "Mobilnäten i Sverige" },
    ],
  },
  {
    slug: "minsta-totalkostnad-bindningstid-2027",
    titel: "Från 1 februari 2027 ska alla abonnemang med bindningstid visa minsta totalkostnad",
    seoTitel: "Minsta totalkostnad vid bindningstid 2027",
    ingress:
      "Från 1 februari 2027 gäller Konsumentverkets regler om minsta totalkostnad alla produkter med bindningstid. I dag gäller de bara mobiler med abonnemang.",
    avsandare: "Konsumentverket",
    kategori: "Regler och konsument",
    typ: "nyhet",
    bild: "avtal-penna-miniraknare",
    nyckeltal: {
      varde: "1 feb 2027",
      text: "gäller kravet på minsta totalkostnad alla produkter med bindningstid",
    },
    handelseIso: "2026-11-23",
    publiceradIso: "2026-12-14",
    uppdateradIso: "2026-12-14",
    innehall: [
      {
        typ: "p",
        text: "Konsumentverket beslutade den 23 november 2026 om uppdaterade föreskrifter om prisinformation, KOVFS 2026:2. De börjar gälla den 1 februari 2027. En av ändringarna är att reglerna om minsta totalkostnad ska gälla alla produkter med bindningstid. Hittills har de bara gällt mobiltelefoner som säljs med abonnemang. Ändringen gäller alltså även mobilabonnemang med bindningstid som säljs utan telefon.",
      },
      { typ: "h2", text: "Det här är klart" },
      {
        typ: "ul",
        punkter: [
          "Den uppdaterade föreskriften börjar gälla den 1 februari 2027.",
          "Reglerna om minsta totalkostnad gäller då alla produkter med bindningstid. Tidigare gällde de bara mobiltelefoner med abonnemang.",
          "Syftet är bland annat att samma krav på prisinformation ska gälla i en fysisk butik och i en digital försäljningskanal.",
          "Föreskriften förtydligar också hur det tidigare lägsta priset ska anges vid prissänkningar.",
        ],
      },
      { typ: "h2", text: "Så ser det ut i vår jämförelse" },
      {
        typ: "p",
        text: "Den 14 december 2026 har 23 av de 142 privata abonnemangen i jämförelsen bindningstid, 20 med 24 månader och 3 med 12 månader. De finns hos Telia, Tele2, Telenor, Tre och Comviq. På Mobilpoolen står totalkostnaden över 24 månader redan i detaljerna för varje abonnemang.",
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Enligt Konsumentverkets föreskrifter behöver i dag bara mobiler som säljs med abonnemang visa minsta totalkostnad, även om en del operatörer redan anger den. Räkna därför själv på ett abonnemang med bindningstid: månadspriset gånger antalet månader, plus eventuell startavgift. Gäller ett kampanjpris bara en del av bindningstiden betalar du ordinarie pris resten av tiden. Vad bindningstid och uppsägningstid innebär står i [guiden om bindningstid](/guider/bindningstid-uppsagningstid). Vill du slippa binda dig finns [abonnemang utan bindningstid](/utan-bindningstid), och i [jämförelsen](/) ser du alla abonnemang sida vid sida.",
      },
    ],
    kallor: [
      {
        utgivare: "Konsumentverket",
        titel:
          "Prisinformation, regler för företag (avsnittet Uppdaterad föreskrift från 1 februari 2027)",
        url: "https://www.konsumentverket.se/marknadsratt-foretag/prisinformation-regler-for-foretag/",
        datum: "läst 14 december 2026",
      },
      {
        utgivare: "Konsumentverket",
        titel: "KOVFS 2026:2 Konsumentverkets föreskrifter om prisinformation",
        url: "https://publikationer.konsumentverket.se/produkter-och-tjanster/gemensamt-for-alla-produkter-och-tjanster/kovfs-20262-konsumentverkets-foreskrifter-om-prisinformation",
        datum: "beslutad 23 november 2026, gäller från 1 februari 2027",
      },
    ],
    relaterat: [
      { href: "/guider/bindningstid-uppsagningstid", label: "Bindningstid och uppsägningstid" },
      { href: "/utan-bindningstid", label: "Abonnemang utan bindningstid" },
      { href: "/guider/kampanjpris-efter-kampanjen", label: "När kampanjpriset tar slut" },
      { href: "/guider/byta-operator-med-bindningstid", label: "Byta operatör med bindningstid" },
    ],
  },
  {
    slug: "julresa-surf-thailand-usa-2026",
    titel: "Julresa till Thailand eller USA: hos Tre och Telenor ingår surfen",
    seoTitel: "Surf i Thailand och USA över jul",
    ingress:
      "Ska du till Thailand eller USA i jul? Hos Tre och Telenor surfar du där som hemma. Hos Telia kostar 5 GB 199 kr, och Tele2 tar 31 kr/MB utan surfpaket.",
    avsandare: "Mobilpoolen",
    kategori: "Tips och råd",
    typ: "tips",
    bild: "flygplan-solnedgang",
    nyckeltal: { varde: "31 kr/MB", text: "för surf i Thailand och USA hos Tele2 utan surfpaket" },
    handelseIso: "2026-12-12",
    publiceradIso: "2026-12-12",
    uppdateradIso: "2026-12-12",
    innehall: [
      {
        typ: "p",
        text: "Thailand och USA ligger utanför EU och EES, så där gäller inte EU:s regel om surf som hemma. Varje operatör sätter sitt eget pris, och skillnaden mellan de fyra nätoperatörerna är stor. Vi gick igenom deras utlandspriser den 12 december 2026.",
      },
      { typ: "h2", text: "Så här gäller det i jul" },
      {
        typ: "ul",
        punkter: [
          "Tre: tjänsten 3Världen ingår utan extra kostnad när du tecknar mobilabonnemang hos Tre. Du surfar, ringer och sms:ar som hemma i över 100 länder, bland annat Thailand, USA, Schweiz, England och Turkiet, i upp till 30 dagar. Sedan gäller ordinarie utlandspriser tills du har använt abonnemanget i Sverige igen. Med obegränsad surf kan du använda högst 60 GB med 3Världen. Har du ett äldre abonnemang ser du i Mitt3 om 3Världen ingår.",
          "Telenor: med Telenors mobilabonnemang surfar du som hemma på över 50 resmål, bland annat Thailand, USA, Schweiz, Storbritannien och Turkiet. I Thailand kan du med obegränsad surf använda högst 100 GB i månaden. Samtal i Thailand kostar 19 kr/min.",
          "Telia: surfpaket för Thailand och USA kostar 199 kr för 5 GB, 299 kr för 10 GB och 399 kr för 25 GB, giltiga i 14 dagar. Semestervecka ger fria samtal och sms och 1 GB surf i 7 dagar för 299 kr. Utan paket kostar surf i Thailand och USA 4 kr per MB, högst 129 kr per dygn för 0,5 GB.",
          "Tele2: utan surfpaket kostar surf i Thailand och USA 31 kr per MB. För USA, Kanada och Mexiko finns ett paket med 50 GB i 7 dagar för 349 kr. I Tele2:s Obegränsad Max ingår surf i många länder utanför EU, med 60 GB i månaden i de vanligaste resmålen enligt Tele2. Mängden varierar mellan länderna, så se i Tele2:s landlista vad som gäller för ditt resmål.",
        ],
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Kontrollera före resan vad som gäller för just ditt abonnemang och resmål, eftersom varumärken på samma nät kan ha andra villkor. Hos Telia och Tele2 kan du köpa surfpaket upp till 30 dagar innan du åker. Telias paket och Tele2:s paket för USA, Kanada och Mexiko börjar gälla när du är framme. Tele2 har en kostnadsspärr för surf utomlands påslagen från start. Mer om resepaket, rese-eSIM och lokala SIM-kort står i guiden om att [surfa utanför EU](/guider/surfa-utanfor-eu). Reser du ofta utanför EU kan det löna sig att välja ett abonnemang där utlandssurfen ingår. Jämför priserna i [jämförelsen](/).",
      },
    ],
    kallor: [
      {
        utgivare: "Tre",
        titel: "3Världen",
        url: "https://www.tre.se/handla/tjanster/3varlden",
        datum: "hämtad 12 december 2026",
      },
      {
        utgivare: "Telenor",
        titel: "Roaming: surfa som hemma utomlands",
        url: "https://www.telenor.se/roaming/",
        datum: "hämtad 12 december 2026",
      },
      {
        utgivare: "Telenor",
        titel: "Roaming: priser i och till Thailand",
        url: "https://www.telenor.se/roaming/thailand/",
        datum: "hämtad 12 december 2026",
      },
      {
        utgivare: "Telia",
        titel: "Roaming i Thailand",
        url: "https://www.telia.se/roaming/thailand",
        datum: "hämtad 12 december 2026",
      },
      {
        utgivare: "Telia",
        titel: "Roaming i USA",
        url: "https://www.telia.se/roaming/usa",
        datum: "hämtad 12 december 2026",
      },
      {
        utgivare: "Tele2",
        titel: "Utlandspriser: Thailand",
        url: "https://www.tele2.se/utland/thailand",
        datum: "hämtad 12 december 2026",
      },
      {
        utgivare: "Tele2",
        titel: "Utlandspriser: USA",
        url: "https://www.tele2.se/utland/usa",
        datum: "hämtad 12 december 2026",
      },
    ],
    relaterat: [
      { href: "/guider/surfa-utanfor-eu", label: "Surfa utanför EU" },
      { href: "/guider/surfa-i-eu", label: "Surfa i EU" },
      { href: "/operatorer/tre", label: "Tre: priser och villkor" },
      { href: "/operatorer/telenor", label: "Telenor: priser och villkor" },
    ],
  },
  {
    slug: "telia-utlandssparr-inkommande-samtal",
    titel: "Telia låter mobilkunder spärra alla samtal från utländska nummer",
    seoTitel: "Telia: spärr mot utländska nummer",
    ingress:
      "Telias privatkunder kan nu själva spärra inkommande samtal från utländska nummer. Telia har i år stoppat 17,2 miljoner bluffsamtal från utländska nummer.",
    avsandare: "Telia",
    kategori: "Operatörer",
    typ: "nyhet",
    bild: "mobil-varldskarta",
    nyckeltal: {
      varde: "17,2 milj.",
      text: "bluffsamtal från utländska nummer har Telia stoppat i år",
    },
    handelseIso: "2026-12-02",
    publiceradIso: "2026-12-03",
    uppdateradIso: "2026-12-03",
    innehall: [
      {
        typ: "p",
        text: "Den 2 december 2026 lanserade Telia Utlandsspärr inkommande. Med spärren kan du som är privatkund hos Telia med mobilabonnemang stoppa alla samtal från utländska mobil- och fastnätsnummer. Enligt Telia är nära vart tredje inkommande samtal från utländska nummer bedrägligt när trycket är som högst.",
      },
      { typ: "h2", text: "Det här är klart" },
      {
        typ: "ul",
        punkter: [
          "Spärren stoppar inkommande samtal från alla utländska mobil- och fastnätsnummer.",
          "Svenska nummer kan fortfarande ringa dig, även när de ringer från utlandet. Sms påverkas inte.",
          "Du slår på och stänger av spärren själv i Mitt Telia. En ändring kan ta upp till 30 minuter.",
          "Tjänsten ingår för Telias privatkunder med mobilabonnemang. Telia kallar sig först i Sverige med den.",
          "Telia har i år stoppat 28,4 miljoner bluffsamtal, varav 17,2 miljoner kom från utländska nummer. Pressmeddelandet anger perioden både som årets tre första kvartal och som 1 januari till 31 oktober 2026.",
          "Sedan tidigare kan Telias kunder spärra utgående samtal till utländska nummer.",
        ],
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Spärren passar dig som sällan eller aldrig får samtal från utländska nummer. Har du släkt, vänner eller jobb utomlands stoppas även deras samtal så länge spärren är på, så stäng av den när du väntar ett sådant samtal. Bedragare kan också ringa från svenska nummer, och dem stoppar spärren inte. Lägg på om någon ber om koder, BankID eller pengar. Fler råd står i guiden om [bedrägerier, SIM-swap och bluffsamtal](/guider/bedrageri-sim-swap-och-bluffsamtal). Telia har sedan oktober också [ett filter mot kända bedrägerisajter](/nyheter/telia-internetfilter-bedragerisajter). Priser och villkor hos Telia finns på [Telias operatörssida](/operatorer/telia).",
      },
    ],
    kallor: [
      {
        utgivare: "Telia",
        titel: "Var tredje utlandssamtal kan vara bluff - Telia först i Sverige med ny spärr",
        url: "https://press.telia.se/pressreleases/var-tredje-utlandssamtal-kan-vara-bluff-telia-foerst-i-sverige-med-ny-spaerr-3485272",
        datum: "2 december 2026",
      },
    ],
    relaterat: [
      {
        href: "/guider/bedrageri-sim-swap-och-bluffsamtal",
        label: "Bedrägerier, SIM-swap och bluffsamtal",
      },
      { href: "/operatorer/telia", label: "Telia: priser och villkor" },
      { href: "/guider/ringa-utomlands-billigt", label: "Ringa utomlands billigt" },
    ],
  },
  {
    slug: "se-alert-test-7-december-2026",
    titel: "SE-Alert testades 7 december och nådde 99 procent av mobilcellerna",
    seoTitel: "SE-Alert testades i mobilen 7 december",
    ingress:
      "Testet av SE-Alert 7 december nådde 99 procent av mobilcellerna i Sverige. Fick du inget larm: uppdatera mobilen och se över inställningarna.",
    avsandare: "PTS",
    kategori: "Nät och täckning",
    typ: "nyhet",
    bild: "varningssiren-mast",
    nyckeltal: {
      varde: "99 %",
      text: "av mobilcellerna i Sverige nåddes av testet 7 december",
    },
    handelseIso: "2026-12-01",
    publiceradIso: "2026-12-02",
    uppdateradIso: "2026-12-08",
    innehall: [
      {
        typ: "p",
        text: "Måndagen den 7 december klockan 15.00 testades varningssystemet SE-Alert för första gången i hela Sverige. Testet nådde 99 procent av alla mobilceller i landet, skrev Myndigheten för civilt försvar samma dag. Testet skedde samtidigt som kvartalstestet av Hesa Fredrik.",
      },
      { typ: "h2", text: "Nytt efter testet 7 december: så gick det" },
      {
        typ: "ul",
        punkter: [
          "Testet genomfördes enligt plan och bedöms som lyckat, skriver Myndigheten för civilt försvar. Det nådde 99 procent av alla mobilceller i Sverige.",
          "Meddelandet kom drygt en minut sent, vilket enligt myndigheten var inom felmarginalen.",
          "Myndigheten för civilt försvar, PTS, SOS Alarm och mobilnätsoperatörerna analyserar nu data och synpunkter. Utvärderingen ligger till grund för beslutet om när SE-Alert ska börja användas för Viktigt meddelande till allmänheten.",
          "Fick du inget meddelande ska du i första hand kontrollera programvaran, uppdatera mobilen och se över inställningarna, enligt myndigheten. Mobilen kan också ha varit avstängd, i flygplansläge eller utan kontakt med mobilnätet.",
        ],
      },
      { typ: "h2", text: "Det här gällde testet" },
      {
        typ: "ul",
        punkter: [
          "SE-Alert skickar Viktigt meddelande till allmänheten direkt till mobilen via mobilmasterna, med tekniken cell broadcast. Ingen app eller registrering behövs. Systemet är i drift sedan 1 juli 2026.",
          "Alla i Sverige med en uppdaterad smart mobil som är påslagen och ansluten till mobilnätet får testet, även barn och turister.",
          "Mobilen visar en textnotis med skarp ljudsignal och vibration, även i tyst läge. Texten är på svenska följt av engelska.",
          "De fyra nätägande operatörerna Telia, Telenor, Tele2 och Tre deltar, tillsammans med Myndigheten för civilt försvar, SOS Alarm och PTS.",
          "iPhone behöver vara iPhone 11 eller senare med iOS 26.5 eller senare och uppdaterade operatörsinställningar. För bäst funktion behövs iOS 27.2, eftersom tidigare versioner kan visa fel rubriker eller översättningar. Android behöver version 12 eller senare (Android Go 13) med Google Play-systemuppdatering från juni 2026 eller senare.",
        ],
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Fick du inget larm den 7 december, och mobilen var påslagen och hade täckning: uppdatera den nu, så att den kan ta emot nästa varning. På iPhone kan du behöva godkänna nya operatörsinställningar, som du hittar under Inställningar, Allmänt, Om. Se också över inställningarna, som Myndigheten för civilt försvar råder. Du behöver inte anmäla dig eller ladda ner någon app.",
      },
      {
        typ: "p",
        text: "SE-Alert fungerar oavsett vilken operatör eller vilket abonnemang du har, enligt Myndigheten för civilt försvar. De fyra nätägarna har byggt in tekniken i sina nät, och operatörer utan eget nät går i något av dem. Här ser du [vilket nät din operatör använder](/guider/vilket-nat-anvander-operatoren). Läs mer om [mobilnäten i Sverige](/nat).",
      },
    ],
    kallor: [
      {
        utgivare: "PTS",
        titel: "SE-Alert testas i hela landet",
        url: "https://via.tt.se/pressmeddelande/4664547/se-alert-testas-i-hela-landet?publisherId=3236104&lang=sv",
        datum: "1 december 2026",
      },
      {
        utgivare: "Myndigheten för civilt försvar",
        titel: "SE-Alert: viktigt meddelande direkt i mobilen",
        url: "https://www.mcf.se/sv/rad-till-privatpersoner/skyddsrum-utrymning-och-varningssystem/viktigt-meddelande-till-allmanheten-vma-och-andra-varningar/se-alert/",
        datum: "granskad 1 december 2026",
      },
      {
        utgivare: "Myndigheten för civilt försvar",
        titel: "Test av SE-Alert genomfört enligt plan",
        url: "https://www.mynewsdesk.com/se/mcf/pressreleases/test-av-se-alert-genomfoert-enligt-plan-3486276",
        datum: "7 december 2026",
      },
    ],
    relaterat: [
      { href: "/nat", label: "Mobilnäten i Sverige" },
      { href: "/guider/vilket-nat-anvander-operatoren", label: "Vilket nät använder operatören?" },
      { href: "/guider/2g-3g-nedslackning", label: "2G och 3G släcks ned" },
    ],
  },
  {
    slug: "mobilpriserna-november-2026",
    titel: "Mobilpriserna i november 2026: obegränsad surf 32 kr billigare i median",
    seoTitel: "Mobilpriserna i november 2026",
    ingress:
      "Medianpriset för obegränsad surf sjönk från 459 till 427 kr/mån första året i november. 58 procent av abonnemangen hade kampanjpris, mot 52 i oktober.",
    avsandare: "Mobilpoolen",
    kategori: "Priser och villkor",
    typ: "fast",
    bild: "vag-mynt",
    nyckeltal: {
      varde: "427 kr",
      text: "median per månad första året för obegränsad surf i november",
    },
    handelseIso: "2026-11-30",
    publiceradIso: "2026-12-01",
    uppdateradIso: "2026-12-01",
    innehall: [
      {
        typ: "p",
        text: "Black Week drog ned priserna på obegränsad surf och små surfmängder i november. Mobilpoolens [prisindex](/prisindex) räknar snittpriset per månad första året, med kampanjpris och startavgift, för 89 abonnemang från 15 operatörer som alla privatpersoner kan teckna. Novembers siffror är kontrollerade 30 november, oktobers 29 oktober.",
      },
      { typ: "h2", text: "Det här ändrades i november" },
      {
        typ: "ul",
        punkter: [
          "Obegränsad surf: 427 kr/mån i median, 32 kr lägre än i oktober (459 kr).",
          "5 till 15 GB: 147 kr/mån, 16 kr lägre (163 kr). 1 till 3 GB: 109,50 kr, 6 kr lägre.",
          "20 till 60 GB: 238 kr/mån, 3,50 kr lägre. 10 till 30 GB: 199 kr, i stort sett oförändrat.",
          "50 till 150 GB och 100 till 300 GB: 285 kr/mån, 3 kr högre än i oktober (282 kr).",
          "Andelen abonnemang med kampanjpris steg från 51,8 till 58,4 procent. När kampanjen tar slut höjs priset med 180 kr/mån i median, mot 130 kr i oktober.",
        ],
      },
      { typ: "h2", text: "Prisändringar i november" },
      {
        typ: "ul",
        punkter: [
          "Inga ordinarie priser för privatpersoner ändrades. Vår logg visar i stället 96 ändrade kampanjpriser på privatabonnemang hos tio operatörer.",
          "Nytt: Tre utan bindningstid (6 GB 249 kr, 25 GB 349 kr och obegränsad surf 449 kr/mån, 2 november) och Tellus 100 GB för 18 till 54 år (349 kr/mån, 4 november).",
          "Telia Mobil Obegränsad med 24 månaders bindningstid lades till 8 november (449 kr/mån i 12 månader, sedan 499 kr) och togs bort igen 1 december. Telia Mobil 10 GB med 24 månaders bindningstid togs bort 17 november.",
          "Företag: ordinarie pris för Telia Företag 10 GB höjdes från 349 till 399 kr/mån exkl. moms (10 november). 349 kr gäller nu som kampanjpris i 24 månader med bindningstid.",
        ],
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Novembers siffror är tagna sista dagen av Black Week hos flera operatörer. Dagen efter, 1 december, var medianen för obegränsad surf 454 kr/mån och för 5 till 15 GB 159,50 kr. Har du tecknat ett kampanjpris: se efter när det tar slut och vad du betalar sedan. Jämför snittpriset första året i [jämförelsen](/) och se [kampanjerna just nu](/kampanjer).",
      },
    ],
    kallor: [
      {
        utgivare: "Mobilpoolen",
        titel: "Prisindex för mobilabonnemang",
        url: "https://mobilpoolen.se/prisindex",
        datum: "kontrollerad 30 november och 1 december 2026",
      },
      {
        utgivare: "Tre",
        titel: "Mobilabonnemang",
        url: "https://www.tre.se/handla/mobilabonnemang/abonnemang",
        datum: "kontrollerad 2 november 2026",
      },
      {
        utgivare: "Tellus",
        titel: "Handla",
        url: "https://tellusmobil.se/handla/",
        datum: "kontrollerad 4 november 2026",
      },
    ],
    relaterat: [
      { href: "/prisindex", label: "Prisindex för mobilabonnemang" },
      { href: "/kampanjer", label: "Kampanjer just nu" },
      { href: "/obegransad-surf", label: "Obegränsad surf" },
      { href: "/guider/kampanjpris-efter-kampanjen", label: "När kampanjpriset tar slut" },
    ],
  },
  {
    slug: "telia-koper-telavox-foretagskunder",
    titel: "Telia köper Telavox företagskunder i Norden",
    seoTitel: "Telia köper Telavox företagskunder",
    ingress:
      "Telia köper Telavox nordiska företagskunder för 3,8 miljarder kronor. I Sverige gäller det cirka 180 000 mobilanvändare. Affären väntas bli klar 2027.",
    avsandare: "Telia",
    kategori: "Operatörer",
    typ: "nyhet",
    bild: "konferensrum-tomt",
    nyckeltal: { varde: "180 000", text: "mobilanvändare hos Telavox i Sverige ingår i affären" },
    handelseIso: "2026-11-12",
    publiceradIso: "2026-11-14",
    uppdateradIso: "2026-11-14",
    innehall: [
      {
        typ: "p",
        text: "Telia Company meddelade den 12 november 2026 att bolaget har tecknat ett bindande avtal om att köpa Telavox kundbas för företagstjänster i Norden. Telavox säljer mobilabonnemang till företag tillsammans med en molnbaserad växel. Affären omfattar cirka 24 000 företag i Sverige, Finland, Norge och Danmark, de flesta små och medelstora.",
      },
      { typ: "h2", text: "Det här är klart" },
      {
        typ: "ul",
        punkter: [
          "Telia betalar 3,8 miljarder kronor, plus en möjlig tilläggsköpeskilling på 0,2 miljarder kronor.",
          "Kundbasen har över 325 000 användare, varav över 240 000 med mobilabonnemang. Cirka 180 000 av mobilanvändarna finns i Sverige.",
          "Enligt Telia använder de flesta av Telavox mobilanvändare i Sverige redan Telias mobilnät, genom ett grossistavtal som gäller till 2027. Övriga finns i en konkurrents nät.",
          "Telia licensierar Telavox plattform för växel, telefoni, meddelanden och möten, och ska erbjuda den både till de köpta kunderna och till sina egna företagskunder.",
          "Affären kräver godkännande av myndigheter och väntas bli klar under första kvartalet 2027.",
        ],
      },
      { typ: "h2", text: "Det här är inte klart" },
      {
        typ: "ul",
        punkter: [
          "Varken Telia eller Telavox har sagt något om att priser, villkor eller avtal ändras för kunderna.",
          "Det framgår inte när eller hur kunderna flyttas över till Telia.",
        ],
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Har ditt företag abonnemang hos Telavox behöver du inte göra något nu. Telavox skriver att du fortsätter använda dina tjänster som vanligt och att bolagen arbetar var för sig tills affären är klar. Läs besked om nya villkor noga om de kommer. Vill du jämföra innan dess finns [företagsabonnemang från flera operatörer](/foretag) på Mobilpoolen, och här står [hur du säger upp Telavox](/saga-upp/telavox).",
      },
    ],
    kallor: [
      {
        utgivare: "Telia Company",
        titel:
          "Telia förvärvar Telavox nordiska kundbas för företagstjänster och licensierar deras plattform för enhetlig kommunikation",
        url: "https://mfn.se/cis/a/telia-company/telia-company-telia-forvarvar-telavox-nordiska-kundbas-for-foretagstjanster-och-licensierar-deras-plattform-for-enhetlig-kommunikation-95d54c95",
        datum: "12 november 2026",
      },
      {
        utgivare: "Telavox",
        titel:
          "Telia förvärvar Telavox nordiska kundbas och licensierar bolagets kommunikationsplattform",
        url: "https://telavox.se/nyheter/telia-forvarvar-telavox-nordiska-kundbas-och-licensierar-bolagets-kommunikationsplattform/",
        datum: "12 november 2026",
      },
    ],
    relaterat: [
      { href: "/operatorer/telavox", label: "Telavox: nät och villkor" },
      { href: "/operatorer/telia", label: "Telia: priser och villkor" },
      { href: "/foretag", label: "Jämför företagsabonnemang" },
      { href: "/saga-upp/telavox", label: "Säga upp Telavox" },
    ],
  },
  {
    slug: "black-week-2026-mobilabonnemang",
    titel: "Black Week 2026: så mycket betalar du när kampanjmånaderna är slut",
    seoTitel: "Black Week 2026: mobilabonnemang",
    ingress:
      "Black Week är slut och flera operatörer har julkampanjer. Hallons Jul-deal: 5 GB kostar 9 kr/mån i fyra månader, sedan 109 kr.",
    avsandare: "Mobilpoolen",
    kategori: "Tips och råd",
    typ: "tips",
    bild: "shoppingkassar-paket",
    nyckeltal: { varde: "109 kr", text: "per månad efter fyra månader för 9 kr (Hallon 5 GB)" },
    handelseIso: "2026-11-10",
    publiceradIso: "2026-11-10",
    uppdateradIso: "2026-12-04",
    innehall: [
      {
        typ: "p",
        text: "Black Friday infaller den 27 november 2026, men Hallons kampanj på mobilabonnemang pågick i flera veckor. Hallon startade sina Black Weeks den 3 november och skrev att de pågick till och med 2 december. Kampanjpriset gäller i fyra månader och bara när du tecknar ett nytt abonnemang.",
      },
      { typ: "h2", text: "Hallons Black Weeks" },
      {
        typ: "ul",
        punkter: [
          "Hallon 5 GB: 9 kr/mån i fyra månader, sedan 109 kr/mån. 200 GB extra surfpott (tidigare 60 GB).",
          "Hallon 100 GB: 49 kr/mån i fyra månader, sedan 359 kr/mån. 200 GB extra surfpott (tidigare 100 GB).",
          "Bredvid varje Black Weeks-pris visar Hallon ett tidigare lägsta pris som är 10 kr högre per månad, till exempel 19 kr i stället för 9 kr för 5 GB. Under fyra månader blir skillnaden 40 kr.",
        ],
      },
      { typ: "h2", text: "Nytt 12 november: Comviq och Tele2 har startat" },
      {
        typ: "ul",
        punkter: [
          "Comviq har startat sina Black Weeks: 75 % rabatt i sex månader, med eller utan bindningstid. 5 GB kostar 29 kr/mån och sedan 129 kr/mån. 100 GB kostar 89 kr/mån och sedan 359 kr/mån. Med 12 månaders bindningstid får du också dubbel surf i 12 månader. Kampanjen gäller nya kunder och dig som byter från kontantkort. Slutdatum framgår inte.",
          "Tele2 har startat Black Cheap Weeks med samma pris i 24 månader och 24 månaders bindningstid. 15 GB kostar 199 kr/mån med dubbel surf (30 GB), och Obegränsad 299 kr/mån. Tele2 visar 329 respektive 479 kr/mån som tidigare pris. Slutdatum framgår inte.",
        ],
      },
      { typ: "h2", text: "Nytt 13 november: Telenor har smygstartat" },
      {
        typ: "ul",
        punkter: [
          "Telenor kallar sina nya priser för en smygstart på Black Week. De gäller i 24 månader och kräver 24 månaders bindningstid. Slutdatum framgår inte.",
          "Obegränsat kostar 349 kr/mån i 24 månader och sedan 499 kr/mån. Obegränsat Plus kostar 469 kr/mån och sedan 629 kr/mån. 25 GB kostar 329 kr/mån och sedan 399 kr/mån.",
          "10 GB ingår inte i kampanjen och kostar 299 kr/mån.",
        ],
      },
      { typ: "h2", text: "Nytt 16 november: Telia har startat och Tele2 har ett slutdatum" },
      {
        typ: "ul",
        punkter: [
          "Telia skriver att Black Week hos Telia pågår från 16 till 30 november. Obegränsad kostar 250 kr/mån i sex månader och sedan 499 kr/mån. Obegränsad Plus kostar 285 kr/mån och sedan 569 kr/mån. Båda kräver 24 månaders bindningstid.",
          "Tele2 skriver nu att erbjudandena under Black Cheap Weeks gäller till och med 30 november 2026.",
        ],
      },
      { typ: "h2", text: "Nytt 21 november: Fello och Vimla, och Comviq har ett slutdatum" },
      {
        typ: "ul",
        punkter: [
          "Fello har Black Week från 20 till 30 november 2026. Alla abonnemang kostar 30 kr/mån i tre månader vid nybeställning, inte vid byte av abonnemang. 5 GB får dubbel surf och kostar sedan 120 kr/mån. 100 GB får trippel surf (300 GB) och kostar sedan 370 kr/mån. Extra surfen gäller i 24 månader och det finns ingen bindningstid.",
          "Fello visar 20 kr/mån som tidigare lägsta pris. Före Black Week kostade de första tre månaderna alltså 10 kr mindre i månaden.",
          "Vimla kallar sin kampanj Black Month. Nya kunder betalar 20 kr/mån i tre månader och får dubbel surf i 24 månader, utan bindningstid. 5 GB kostar sedan 120 kr/mån och 100 GB 370 kr/mån. Slutdatum framgår inte.",
          "Comviq skriver nu att Black Week-priserna gäller till och med 30 november 2026.",
        ],
      },
      { typ: "h2", text: "Nytt 23 november: Vimla förlänger kampanjpriset till fyra månader" },
      {
        typ: "ul",
        punkter: [
          "Vimla kallar nu kampanjen Black Week. Alla surfnivåer kostar 20 kr/mån i fyra månader i stället för tre, och dubbel surf gäller fortfarande i 24 månader. 5 GB kostar sedan 120 kr/mån och 100 GB 370 kr/mån. Längre ned på Vimlas startsida står fortfarande tre månader, så kontrollera antalet månader i beställningen. Slutdatum framgår inte.",
        ],
      },
      { typ: "h2", text: "Nytt 24 november: Tre har startat" },
      {
        typ: "ul",
        punkter: [
          "Tre har Black Week till och med 30 november 2026. Priserna kräver 24 månaders bindningstid. Obegränsat kostar 299 kr/mån (tidigare 429 kr), 25 GB 249 kr/mån med dubbel surf (tidigare 329 kr) och 6 GB 199 kr/mån (tidigare 229 kr).",
          "En extra användare kostar från 119 kr/mån (tidigare 149 kr). Tres exempel: obegränsad surf för tre personer kostar 537 kr/mån, mot 727 kr tidigare.",
          "Tre anger minsta totalkostnad 7 176 kr för Obegränsat, alltså 299 kr i 24 månader. Vad priset blir efter 24 månader framgår inte.",
        ],
      },
      { typ: "h2", text: "Nytt 1 december: Black Week är slut" },
      {
        typ: "ul",
        punkter: [
          "Telia har bytt till ett julerbjudande. Obegränsad Plus kostar 469 kr/mån i 12 månader och sedan 569 kr/mån, med 24 månaders bindningstid. Obegränsad med bindningstid finns inte längre.",
          "Tele2 har bytt till Cheap Christmas med samma pris i 24 månader och 24 månaders bindningstid. 15 GB kostar 249 kr/mån med dubbel surf (30 GB), Obegränsad 379 kr/mån och Obegränsad Max 429 kr/mån.",
          "Tre har inga kampanjpriser. Med 24 månaders bindningstid kostar Obegränsat 429 kr/mån, 25 GB 329 kr och 6 GB 229 kr.",
          "Telenor kräver fortfarande 24 månaders bindningstid men har höjt kampanjpriserna. Obegränsat kostar 449 kr/mån i 24 månader (var 349 kr), Obegränsat Plus 529 kr (var 469 kr) och 25 GB 349 kr (var 329 kr). Nytt är 10 GB för 229 kr/mån i 24 månader, sedan 249 kr.",
          "Comviq har halva priset i sex månader: 5 GB 59 kr/mån och sedan 129 kr, 100 GB 179 kr/mån och sedan 359 kr. Med 12 månaders bindningstid får du också dubbel surf för alltid. Slutdatum framgår inte.",
          "Fello kostar 20 kr/mån i tre månader och ger 100 GB extra surf i 12 månader. Slutdatum framgår inte.",
          "Hallons Black Weeks och Vimlas kampanj syntes fortfarande 1 december.",
        ],
      },
      { typ: "h2", text: "Nytt 4 december: Hallon har bytt till en Jul-deal" },
      {
        typ: "ul",
        punkter: [
          "Hallons Black Weeks är slut. Jul-dealen ger 9 till 59 kr/mån i fyra månader och 100 GB extra surfpott (var 200 GB). Den gäller bara nytt abonnemang, och slutdatum framgår inte.",
          "5 GB kostar som förut 9 kr/mån i fyra månader och sedan 109 kr. 100 GB kostar 59 kr/mån i fyra månader (var 49 kr) och sedan 359 kr.",
          "Vimla har sedan 2 december 10 till 50 kr/mån i tre månader beroende på surfnivå (var 20 kr i fyra månader) och dubbel surf i 24 månader. 5 GB kostar 10 kr/mån i tre månader och sedan 120 kr.",
        ],
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Räkna på hela året, inte på första fakturan. Efter fyra månader stiger Hallons pris med mellan 100 och 300 kr i månaden, beroende på surfmängd. För 100 GB blir snittet första året 259 kr i månaden. Hallon har ingen bindningstid, så du kan byta igen när kampanjen är slut. Den 4 december ger Hallons 5 GB 76 kr i månaden i snitt första året, mot 93 kr för Vimlas, 94 kr för Comviqs utan bindningstid och 95 kr för Fellos. Hos Tele2, Tre och Telenor är du i stället bunden i 24 månader. Med obegränsad surf kostar det under bindningstiden 379 kr i månaden hos Tele2, 429 kr hos Tre och 449 kr hos Telenor. Hos Telia gäller julpriset de första 12 av 24 bundna månader, så Obegränsad Plus kostar 519 kr i månaden i snitt under bindningstiden.",
      },
      {
        typ: "p",
        text: "Jämför snittpriset första året i [jämförelsen](/), se alla [kampanjer just nu](/kampanjer) och läs [vad som händer när kampanjpriset tar slut](/guider/kampanjpris-efter-kampanjen).",
      },
    ],
    kallor: [
      {
        utgivare: "Hallon",
        titel: "Mobilabonnemang",
        url: "https://www.hallon.se/mobilabonnemang",
        datum: "kontrollerad 4 december 2026",
      },
      {
        utgivare: "Hallon",
        titel: "Black Friday och Black Week 2026",
        url: "https://www.hallon.se/black-friday",
        datum: "kontrollerad 21 november 2026",
      },
      {
        utgivare: "Telenor",
        titel: "Mobilabonnemang",
        url: "https://www.telenor.se/handla/mobilabonnemang/",
        datum: "kontrollerad 13 november 2026",
      },
      {
        utgivare: "Comviq",
        titel: "Black Weeks",
        url: "https://www.comviq.se/erbjudanden/black-friday",
        datum: "kontrollerad 21 november 2026",
      },
      {
        utgivare: "Comviq",
        titel: "Mobilabonnemang",
        url: "https://www.comviq.se/mobilabonnemang",
        datum: "kontrollerad 12 november 2026",
      },
      {
        utgivare: "Fello",
        titel: "Black Week hos Fello",
        url: "https://www.fello.se/",
        datum: "kontrollerad 21 november 2026",
      },
      {
        utgivare: "Vimla",
        titel: "Black Week hos Vimla",
        url: "https://vimla.se/",
        datum: "kontrollerad 23 november 2026",
      },
      {
        utgivare: "Vimla",
        titel: "Mobilabonnemang",
        url: "https://vimla.se/",
        datum: "kontrollerad 4 december 2026",
      },
      {
        utgivare: "Telia",
        titel: "Black Friday | Black Week 2026 hos Telia",
        url: "https://www.telia.se/erbjudanden/black-friday",
        datum: "kontrollerad 16 november 2026",
      },
      {
        utgivare: "Telia",
        titel: "Välj mobilabonnemang",
        url: "https://www.telia.se/mobilabonnemang",
        datum: "kontrollerad 16 november 2026",
      },
      {
        utgivare: "Tre",
        titel: "Mobilabonnemang: Black Week",
        url: "https://www.tre.se/handla/mobilabonnemang",
        datum: "kontrollerad 24 november 2026",
      },
      {
        utgivare: "Tele2",
        titel: "Black Friday 2026",
        url: "https://www.tele2.se/erbjudanden/black-friday",
        datum: "kontrollerad 16 november 2026",
      },
      {
        utgivare: "Telia",
        titel: "Mobilabonnemang: julerbjudande",
        url: "https://www.telia.se/mobilabonnemang",
        datum: "kontrollerad 1 december 2026",
      },
      {
        utgivare: "Tele2",
        titel: "Mobilabonnemang: Cheap Christmas",
        url: "https://www.tele2.se/mobilabonnemang",
        datum: "kontrollerad 1 december 2026",
      },
      {
        utgivare: "Tre",
        titel: "Mobilabonnemang",
        url: "https://www.tre.se/handla/mobilabonnemang",
        datum: "kontrollerad 1 december 2026",
      },
      {
        utgivare: "Telenor",
        titel: "Mobilabonnemang",
        url: "https://www.telenor.se/handla/mobilabonnemang/",
        datum: "kontrollerad 1 december 2026",
      },
      {
        utgivare: "Comviq",
        titel: "Mobilabonnemang",
        url: "https://www.comviq.se/mobilabonnemang",
        datum: "kontrollerad 1 december 2026",
      },
      {
        utgivare: "Fello",
        titel: "Mobilabonnemang",
        url: "https://www.fello.se/",
        datum: "kontrollerad 1 december 2026",
      },
      {
        utgivare: "Tele2",
        titel: "Mobilabonnemang: Black Cheap Weeks",
        url: "https://www.tele2.se/mobilabonnemang",
        datum: "kontrollerad 12 november 2026",
      },
    ],
    relaterat: [
      { href: "/kampanjer", label: "Kampanjer just nu" },
      { href: "/guider/kampanjpris-efter-kampanjen", label: "När kampanjpriset tar slut" },
      { href: "/verktyg/kampanjkalkylator", label: "Kampanjkalkylatorn" },
      { href: "/operatorer/hallon", label: "Hallon: priser och villkor" },
    ],
  },
  {
    slug: "comviq-bas-dagsavgift-kontantkort",
    titel: "Comviq tar 1,50 kr om dagen på kontantkort utan prisplan",
    seoTitel: "Comviq inför dagsavgift på Bas",
    ingress:
      "Sedan 1 oktober 2026 drar Comviq 1,50 kr om dagen från saldot på kontantkort som ligger på Bas utan aktiv prisplan. En hel månad blir 46,50 kr.",
    avsandare: "Comviq",
    kategori: "Priser och villkor",
    bild: "spargris-tra",
    nyckeltal: { varde: "1,50 kr", text: "om dagen på Bas utan prisplan" },
    handelseIso: "2026-10-01",
    publiceradIso: "2026-11-02",
    uppdateradIso: "2026-11-02",
    innehall: [
      {
        typ: "p",
        text: "Comviq har infört en daglig avgift för kontantkortskunder som ligger på Bas utan någon aktiv prisplan. Avgiften gäller från den 1 oktober 2026 och dras direkt från saldot, för att hålla numret aktivt enligt Comviq.",
      },
      { typ: "h2", text: "Det här gäller" },
      {
        typ: "ul",
        punkter: [
          "Avgiften är 1,50 kr om dagen. Under en månad med 31 dagar blir det 46,50 kr, utöver vad du betalar för samtal, sms och surf.",
          "Har du en aktiv prisplan betalar du ingen dagsavgift så länge prisplanen gäller. När en prisplans giltighetstid går ut hamnar kortet på Bas.",
          "När saldot är 10 kr eller lägre skickar Comviq en påminnelse via sms.",
          "Når saldot 0 kr och du inte tankar inom 7 dagar spärras numret. Du behåller numret och det öppnas igen när du tankar. Nödsamtal till 112 fungerar alltid.",
        ],
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Har du ett Comviq-kontantkort som mest ligger i en låda, eller som bara används ibland, kan saldot nu ta slut av sig självt. Kolla saldot och om du har en prisplan som gäller. Ringer och surfar du lite kan ett annat kontantkort eller ett billigt abonnemang utan bindningstid bli billigare. Jämför på sidan om [kontantkort](/kontantkort) och läs [kontantkort eller abonnemang](/guider/kontantkort-eller-abonnemang).",
      },
    ],
    kallor: [
      {
        utgivare: "Comviq",
        titel: "Avgift för kontantkort Bas",
        url: "https://www.comviq.se/bas-avgift",
        datum: "gäller från 1 oktober 2026",
      },
    ],
    relaterat: [
      { href: "/kontantkort", label: "Jämför kontantkort" },
      { href: "/guider/kontantkort-eller-abonnemang", label: "Kontantkort eller abonnemang?" },
      { href: "/operatorer/comviq", label: "Comviq: priser och villkor" },
    ],
  },
  {
    slug: "ski-mobil-2026-fello-nojdast",
    titel: "SKI Mobil 2026: Fello har nöjdast privatkunder",
    seoTitel: "SKI Mobil 2026: Fello nöjdast",
    ingress:
      "Fello får 81,0 i SKI Mobil 2026, nästan 15 enheter över branschsnittet 66,2. Bland företagen är Telia högst med 69,2.",
    avsandare: "Svenskt Kvalitetsindex",
    kategori: "Operatörer",
    bild: "diagram-papper",
    nyckeltal: { varde: "81,0", text: "Fellos kundnöjdhet bland privatkunder" },
    handelseIso: "2026-10-05",
    publiceradIso: "2026-11-02",
    uppdateradIso: "2026-11-02",
    innehall: [
      {
        typ: "p",
        text: "Svenskt Kvalitetsindex (SKI) publicerade sin årliga mätning av mobiloperatörerna den 5 oktober 2026. Undersökningen bygger på 2 698 intervjuer som gjordes i september 2026.",
      },
      { typ: "h2", text: "Det här visar mätningen" },
      {
        typ: "ul",
        punkter: [
          "Fello har högst kundnöjdhet bland privatkunder med 81,0 av 100.",
          "Branschsnittet för privatkunder ökar från 65,8 i fjol till 66,2.",
          "Bland företagskunder är branschsnittet 67,0, i stort sett samma som i fjol (67,1). Telia är högst med 69,2.",
          "Information i samband med prishöjningar får särskilt svaga omdömen.",
          "Ungefär var fjärde företagskund har haft avbrott eller driftstörningar det senaste året. Informationen under störningen och tiden till åtgärd får lägre betyg än den vanliga tekniska kvaliteten.",
        ],
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Kundnöjdhet säger något om hur andra kunder upplever service, pris och nät, men inte vad du själv kommer att betala. Fello går i Telias nät. Jämför därför både pris efter kampanjen och vilket nät som fungerar där du bor. Se [Fello](/operatorer/fello) och [alla operatörer](/operatorer), eller [jämför abonnemangen](/) direkt.",
      },
      {
        typ: "p",
        text: "Höjer operatören priset under avtalstiden har du ofta rätt att säga upp avtalet. Läs mer i guiden om [prishöjning på mobilabonnemang](/guider/prishojning-mobilabonnemang).",
      },
    ],
    kallor: [
      {
        utgivare: "Svenskt Kvalitetsindex",
        titel: "SKI Mobil 2026",
        url: "https://www.kvalitetsindex.se/wp-content/uploads/2026/10/ski-mobil-2026.pdf",
        datum: "5 oktober 2026",
      },
      {
        utgivare: "Svenskt Kvalitetsindex",
        titel: "SKI Mobiloperatörer",
        url: "https://www.kvalitetsindex.se/branschundersokningar/mobilkunderna/",
        datum: "5 oktober 2026",
      },
    ],
    relaterat: [
      { href: "/operatorer/fello", label: "Fello: priser och villkor" },
      { href: "/basta-mobilabonnemang", label: "Bästa mobilabonnemang" },
      { href: "/guider/mobilmarknaden-i-siffror", label: "Mobilmarknaden i siffror" },
    ],
  },
  {
    slug: "telia-internetfilter-bedragerisajter",
    titel: "Telia blockerar kända bedrägerisajter för alla mobilkunder",
    seoTitel: "Telia blockerar bedrägerisajter",
    ingress:
      "Sedan 5 oktober 2026 stoppar Telia kända bedrägeri- och nätfiskesajter i mobilnätet. Tjänsten Internetfilter ingår utan extra kostnad.",
    avsandare: "Telia",
    kategori: "Operatörer",
    bild: "kort-laptop-betalning",
    nyckeltal: { varde: "0 kr", text: "Internetfilter ingår för Telias mobilkunder" },
    handelseIso: "2026-10-05",
    publiceradIso: "2026-11-02",
    uppdateradIso: "2026-11-02",
    innehall: [
      {
        typ: "p",
        text: "Telia har lanserat Internetfilter, en tjänst som automatiskt blockerar kända bedrägerisajter innan du hinner öppna dem. Den gäller för Telias mobilkunder från den 5 oktober 2026.",
      },
      { typ: "h2", text: "Det här är klart" },
      {
        typ: "ul",
        punkter: [
          "Filtret blockerar kända bedrägeri- och nätfiskesajter (phishing) i mobiltrafiken.",
          "Det körs direkt i Telias nät och jämför mot register över kända bluffsajter som uppdateras löpande. Du behöver inte göra något själv.",
          "Tjänsten ingår utan extra kostnad och påverkar inte surfhastigheten, enligt Telia.",
          "Vill du inte ha den kan du stänga av den via Telias självbetjäning eller kundservice.",
          "I Norge har Telias kunder redan tjänsten. Där stoppas nästan 24 miljoner försök i månaden att nå skadliga sajter eller genomföra attacker med skadlig kod.",
        ],
      },
      {
        typ: "p",
        text: "Enligt Telia gäller skyddet mobiltrafik.",
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Är du Telia-kund får du skyddet automatiskt. Det stoppar bara sajter som redan är kända, så en ny bluffsida kan slinka igenom. Klicka inte på länkar i oväntade sms och mejl, även om de ser ut att komma från banken eller ett paketbolag. I guiden om [bedrägerier, SIM-swap och bluffsamtal](/guider/bedrageri-sim-swap-och-bluffsamtal) finns fler råd. Priser och villkor hos Telia hittar du på [Telias operatörssida](/operatorer/telia).",
      },
    ],
    kallor: [
      {
        utgivare: "Telia",
        titel:
          "Telia stoppar bedrägerisajter automatiskt för alla mobilkunder i ny säkerhetstjänst",
        url: "https://press.telia.se/pressreleases/telia-stoppar-bedraegerisajter-automatiskt-foer-alla-mobilkunder-i-ny-saekerhetstjaenst-3470701",
        datum: "5 oktober 2026",
      },
    ],
    relaterat: [
      {
        href: "/guider/bedrageri-sim-swap-och-bluffsamtal",
        label: "Bedrägerier, SIM-swap och bluffsamtal",
      },
      { href: "/operatorer/telia", label: "Telia: priser och villkor" },
      { href: "/nat/telia", label: "Telias mobilnät" },
    ],
  },
  {
    slug: "nya-mobilnummer-078-oktober-2026",
    titel: "Nya mobilnummer börjar på 078 från 1 oktober",
    seoTitel: "Nya mobilnummer på 078",
    ingress:
      "Från 1 oktober 2026 får operatörerna dela ut mobilnummer som börjar på 078. Det ger nio miljoner nya nummer. Befintliga nummer berörs inte.",
    avsandare: "PTS",
    kategori: "Regler och konsument",
    bild: "esim-simkort-verktyg",
    nyckeltal: { varde: "9 miljoner", text: "nya mobilnummer i 078-serien" },
    handelseIso: "2026-05-13",
    publiceradIso: "2026-11-02",
    uppdateradIso: "2026-11-02",
    innehall: [
      {
        typ: "p",
        text: "Post- och telestyrelsen (PTS) har beslutat att nummerserien 078 ska användas för mobiltelefoni från den 1 oktober 2026. Det frigör nio miljoner nya mobilnummer. Från början skulle ändringen gälla från 1 augusti, men PTS flyttade datumet efter dialog med marknadsaktörerna för att undvika risken för driftstörningar under sommaren.",
      },
      { typ: "h2", text: "Det här är klart" },
      {
        typ: "ul",
        punkter: [
          "Nummer som börjar på 0780, 0781, 0782 och 0784 till 0789 blir vanliga mobilnummer, med samma längd som andra mobilnummer.",
          "Serien 0783 används för GSM-R, ett kommunikationssystem för järnvägen.",
          "Operatörernas interna tjänster, som tidigare låg i 078, flyttas till den nya serien 0578.",
          "Ändringen gäller bara 078-serien, så befintliga mobilnummer berörs inte.",
        ],
      },
      { typ: "h2", text: "Vad det betyder för dig" },
      {
        typ: "p",
        text: "Får du ett nytt abonnemang kan numret börja på 078, och det fungerar som vilket mobilnummer som helst. Du kan också ta med det om du byter operatör, se [byta operatör och behålla numret](/guider/byta-operator-behalla-nummer). Ringer någon från ett 078-nummer är det alltså ett vanligt mobilnummer. Det säger ingenting om vem som ringer, så var lika försiktig som annars med samtal du inte väntat dig.",
      },
    ],
    kallor: [
      {
        utgivare: "PTS",
        titel: "Nytt datum för när mobilnummer i 078-serien kan börja användas",
        url: "https://pts.se/nyheter-och-pressmeddelanden/nytt-datum-for-nar-mobilnummer-i-078-serien-kan-borja-anvandas/",
        datum: "13 maj 2026",
      },
      {
        utgivare: "PTS",
        titel: "PTS skapar nio miljoner nya mobilnummer",
        url: "https://pts.se/nyheter-och-pressmeddelanden/pts-skapar-nio-miljoner-nya-mobilnummer/",
        datum: "16 december 2025",
      },
      {
        utgivare: "PTS",
        titel: "Beslut om ändring av telefoninummerplanen avseende 078-serien",
        url: "https://pts.se/contentassets/e920f15d3440474794a204021098488d/beslut-om-andring-av-telefoninummerplanen-avseende-078-serien.pdf",
        datum: "trädde i kraft 1 februari 2026",
      },
    ],
    relaterat: [
      { href: "/guider/byta-operator-behalla-nummer", label: "Byta operatör och behålla numret" },
      {
        href: "/guider/bedrageri-sim-swap-och-bluffsamtal",
        label: "Bedrägerier, SIM-swap och bluffsamtal",
      },
      { href: "/operatorer", label: "Alla operatörer" },
    ],
  },
];

/** Alla nyheter, nyast först (efter dagen källan publicerades). */
export const NYHETER: Nyhet[] = [...NYHETER_OSORTERADE].sort(
  (a, b) =>
    b.handelseIso.localeCompare(a.handelseIso) || b.publiceradIso.localeCompare(a.publiceradIso),
);

/** Sant när det finns minst en nyhet. Styr sitemap, meny och noindex på /nyheter. */
export const HAR_NYHETER = NYHETER.length > 0;

export function getNyhet(slug: string): Nyhet | undefined {
  return NYHETER.find((n) => n.slug === slug);
}

/** Senaste ändringen i flödet. Används som lastmod för /nyheter. */
export const NYHETER_SENAST_ANDRAD: string =
  NYHETER.map((n) => n.uppdateradIso)
    .sort()
    .at(-1) ?? "2026-11-02";

/** "2026-10-14" blir "14 oktober 2026". */
export function nyhetsdatum(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("sv-SE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Stockholm",
  });
}

export type Textdel = { text: string; href?: string };

/** Delar upp "[text](/sökväg)" i text och länkar. */
export function textdelar(text: string): Textdel[] {
  // Tusentalsavgränsare som hårt mellanslag, så att "1 081 kr" inte bryts.
  text = text.replace(/(\d) (\d{3})(?!\d)/g, "$1 $2");
  const delar: Textdel[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let senast = 0;
  for (const m of text.matchAll(re)) {
    const start = m.index ?? 0;
    if (start > senast) delar.push({ text: text.slice(senast, start) });
    delar.push({ text: m[1]!, href: m[2]! });
    senast = start + m[0].length;
  }
  if (senast < text.length) delar.push({ text: text.slice(senast) });
  return delar;
}

/** Texten utan länkmarkering, för RSS och räkning av ord. */
export function rentext(text: string): string {
  return textdelar(text)
    .map((d) => d.text)
    .join("");
}

/** Bakgrund per kategori för nyckeltalskortet. Alla i sajtens indigoskala. */
export const KATEGORI_BAKGRUND: Record<NyhetKategori, string> = {
  "Priser och villkor": "linear-gradient(135deg, #3b28cc 0%, #2a1c94 100%)",
  Operatörer: "linear-gradient(135deg, #2a1f6e 0%, #16133a 100%)",
  "Nät och täckning": "linear-gradient(135deg, #4a3fb0 0%, #2b2470 100%)",
  "Regler och konsument": "linear-gradient(135deg, #241d5c 0%, #110e2c 100%)",
  "Tips och råd": "linear-gradient(135deg, #5a4fd0 0%, #362c9a 100%)",
};
