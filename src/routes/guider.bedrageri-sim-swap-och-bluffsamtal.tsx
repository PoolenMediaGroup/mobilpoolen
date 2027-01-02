import { createFileRoute } from "@tanstack/react-router";
import {
  A,
  Callout,
  FaqAccordion,
  GuidePage,
  GuideTable,
  H2,
  P,
  UL,
  OL,
} from "@/components/guide-page";
import { getGuide } from "@/lib/guides";
import { articleJsonLd, faqJsonLd, guideBreadcrumb, pageHead } from "@/lib/seo";

const SLUG = "bedrageri-sim-swap-och-bluffsamtal";
const guide = (() => {
  const value = getGuide(SLUG);
  if (!value) throw new Error(`Guiden ${SLUG} saknas i registret.`);
  return value;
})();

const KALLRAD = "-mt-3 mb-6 text-[13.5px] leading-relaxed text-foreground/65";

const TOC = [
  { id: "bluffsamtal", label: "Bluffsamtal och falska nummer" },
  { id: "blockerar", label: "Vad operatörerna blockerar" },
  { id: "bluff-sms", label: "Bluff-sms och 7726" },
  { id: "bankid", label: "BankID och falska rådgivare" },
  { id: "sim-kapning", label: "Om numret kapas" },
  { id: "fragor", label: "Vanliga frågor" },
];

const FAQ = [
  {
    q: "Vart skickar jag bluff-sms?",
    a: "Vidarebefordra sms:et till 7726, som motsvarar SPAM på knappsatsen. Tjänsten togs fram av Telekområdgivarna tillsammans med Polisen och mobiloperatörerna och har funnits sedan november 2023.",
  },
  {
    q: "Kan bedragare ringa från ett svenskt nummer?",
    a: "De kan försöka. Sedan PTS föreskrifter PTSFS 2024:2 ska operatörerna stoppa samtal från utlandet som visar ett svenskt fast nummer (från 4 november 2024) eller ett svenskt mobilnummer (från 3 mars 2025, efter kontroll att numret inte används utomlands). Ett svenskt nummer på displayen är ändå ingen garanti för att samtalet är äkta.",
  },
  {
    q: "Måste operatören stoppa bluff-sms?",
    a: "Ja, om trafikuppgifter ger anledning att anta att sms:et är ett led i ett bedrägeri. Det står i lagen om elektronisk kommunikation sedan den 1 augusti 2026 och gäller även samtal. Alla bluff-sms fastnar ändå inte, så klicka aldrig på länkar du är osäker på.",
  },
  {
    q: "Vad är SIM-kapning?",
    a: "Det betyder att en bedragare får ditt telefonnummer flyttat till ett SIM-kort som bedragaren kontrollerar, till exempel genom att lura operatören. Då kan bedragaren ta emot dina samtal och sms, även engångskoder.",
  },
  {
    q: "Vad gör jag om jag har legitimerat mig med BankID åt en bedragare?",
    a: "Kontakta din bank direkt, så att de kan spärra och stoppa transaktioner. Polisanmäl också. PTS ger samma råd: kontakta banken och polisen.",
  },
];

export const Route = createFileRoute("/guider/bedrageri-sim-swap-och-bluffsamtal")({
  head: () =>
    pageHead({
      title: `${guide.title} | Mobilpoolen`,
      description: guide.excerpt,
      socialTitle: guide.title,
      canonical: `/guider/${SLUG}`,
      ogType: "article",
      scripts: [
        guideBreadcrumb(guide.title, `/guider/${SLUG}`),
        articleJsonLd({
          title: guide.title,
          description: guide.excerpt,
          path: `/guider/${SLUG}`,
          publishedIso: guide.publishedIso,
          updatedIso: guide.updatedIso,
        }),
        faqJsonLd(FAQ),
      ],
    }),
  component: Page,
});

function Page() {
  return (
    <GuidePage
      title={guide.title}
      slug={SLUG}
      breadcrumb
      collapsibleToc
      toc={TOC}
      cta={{ label: "Jämför mobilabonnemang" }}
    >
      <P>
        Lägg på om någon ringer och ber dig legitimera dig med BankID. Vidarebefordra bluff-sms till
        7726. Sedan den 1 augusti 2026 ska operatörerna enligt lag stoppa samtal och sms som kan
        antas vara bedrägerier, men allt fastnar inte. Tappar mobilen plötsligt täckningen utan
        förklaring, kontakta operatören och banken direkt. Numret kan ha kapats.
      </P>

      <H2 id="bluffsamtal">Bluffsamtal och falska nummer</H2>
      <P>
        Bedragare ringer ofta från utlandet men låter det se ut som ett svenskt nummer på displayen.
        Det kallas spoofing. Numret kan likna din banks, en myndighets eller ett vanligt
        mobilnummer. Syftet är att du ska lita på samtalet.
      </P>
      <P>
        En annan metod är wangiri. Du får ett missat samtal från ett utländskt nummer, och om du
        ringer tillbaka kan samtalet bli mycket dyrt. Ring aldrig tillbaka till okända utländska
        nummer.
      </P>

      <H2 id="blockerar">Vad operatörerna blockerar</H2>
      <P>
        Sedan den 1 augusti 2026 står det i lagen om elektronisk kommunikation att operatören inte
        får förmedla ett samtal eller sms om trafikuppgifter ger anledning att anta att det är ett
        led i ett bedrägeri. Det gäller också försök att vilseleda många mottagare på annat sätt.
      </P>
      <UL>
        <li>
          Samtal, sms, mms och RCS omfattas. Mejl och appar som inte använder telefonnummer omfattas
          inte.
        </li>
        <li>
          Enligt PTS ska bedömningen bygga på till exempel avvikande trafikmönster och andra
          tekniska tecken, inte på innehållet i samtalet eller sms:et.
        </li>
        <li>
          PTS ska ta fram föreskrifter om hur lagen ska användas, bland annat för sms. Målet är att
          de ska börja användas i början av 2027.
        </li>
      </UL>
      <p className={KALLRAD}>
        Källor:{" "}
        <A href="https://data.riksdagen.se/dokument/sfs-2022-482.html">
          lagen (2022:482) om elektronisk kommunikation
        </A>
        , 4 kap. 12 §, prop. 2025/26:233 och{" "}
        <A href="https://pts.se/nyheter-och-pressmeddelanden/nya-regler-ska-stoppa-sms--och-telefonbedragerier/">
          PTS nyhet 12 juni 2026
        </A>
        .
      </p>
      <P>
        Sedan tidigare kräver PTS föreskrifter PTSFS 2024:2 att operatörerna stoppar vissa samtal
        från utlandet:
      </P>
      <GuideTable
        head={["Samtal från utlandet som visar", "Ska stoppas från", "Bra att veta"]}
        rows={[
          [
            "Ett svenskt fast nummer",
            "4 november 2024",
            "Gäller samtal från utlandet till Sverige",
          ],
          [
            "Ett svenskt mobilnummer",
            "3 mars 2025",
            "Efter kontroll att numret inte faktiskt används utomlands",
          ],
        ]}
      />
      <P>I vissa fall ska operatören dölja numret i stället för att stoppa samtalet.</P>
      <p className={KALLRAD}>Källa: PTS, Telephone scams / spoofing, PTSFS 2024:2.</p>
      <P>
        Operatörerna stoppar mycket. Telia uppger att de stoppade 54 miljoner bedrägerisamtal 2024,
        varav 17 miljoner med falska nummer och 37 miljoner wangiri-samtal. Under första halvåret
        2025 stoppade Telia över 31 miljoner bluffsamtal. Våren 2025 anslöt Telia också till en
        gemensam branschlösning mot falska nummer mellan operatörernas nät. Under hela 2026 stoppade
        Telia 34,3 miljoner misstänkta bedrägerisamtal,{" "}
        <A href="/nyheter/telia-stoppade-bedragerisamtal-2026">närmare 63 procent färre än 2025</A>.
      </P>
      <p className={KALLRAD}>
        Källa: Telias pressmeddelanden 19 december 2024, 10 juli 2025 och 31 december 2026.
      </p>
      <P>
        Har du mobilabonnemang som privatkund hos Telia kan du sedan den 2 december 2026 själv{" "}
        <A href="/nyheter/telia-utlandssparr-inkommande-samtal">
          spärra alla samtal från utländska nummer
        </A>
        . Spärren stoppar inte sms och inte samtal från svenska nummer.
      </P>
      <Callout>
        Blockeringen tar inte bort risken. Ett samtal kan komma från ett svenskt nummer som
        bedragarna faktiskt använder. Lita aldrig på numret på displayen.
      </Callout>

      <H2 id="bluff-sms">Bluff-sms och 7726</H2>
      <P>
        Bluff-sms handlar ofta om ett paket som inte kunnat levereras, en obetald avgift, en vinst
        eller ett konto som ska spärras. Det finns oftast en länk eller ett nummer att ringa.
      </P>
      <OL>
        <li>Klicka inte på länken och svara inte.</li>
        <li>Vidarebefordra sms:et till 7726. Det motsvarar SPAM på knappsatsen.</li>
        <li>Radera sms:et.</li>
        <li>Har du redan lämnat uppgifter, kontakta banken direkt.</li>
      </OL>
      <P>
        Nummer 7726 finns sedan november 2023 och togs fram av Telekområdgivarna tillsammans med
        Polisen, Tre och andra mobiloperatörer. Lär även barnen detta. Se{" "}
        <A href="/guider/sparra-kop-barn-mobil">spärra köp på barnens mobil</A>.
      </P>

      <H2 id="bankid">BankID och falska rådgivare</H2>
      <P>
        Bedragare försöker ofta få dig att legitimera dig eller signera med BankID.
        Telekområdgivarna ger rådet: logga aldrig in med BankID på någon annans uppmaning om du inte
        är helt säker på vem motparten är.
      </P>
      <UL>
        <li>Lägg på om någon ringer upp dig och ber dig legitimera dig med BankID.</li>
        <li>Har du lämnat ut uppgifter eller godkänt något, kontakta banken och polisanmäl.</li>
        <li>
          Telekområdgivarna varnar för bedragare som utger sig för att vara just dem och påstår att
          abonnemang har tecknats i ditt namn.
        </li>
      </UL>
      <P>
        Ringer en säljare upp dig som privatperson och säljer ett abonnemang gäller avtalet bara om
        du efter samtalet godkänner erbjudandet skriftligt. Det följer av distansavtalslagen. Läs
        mer om <A href="/guider/angerratt-mobilabonnemang">ångerrätt på mobilabonnemang</A>. Vill du
        klaga på något operatören har gjort, se{" "}
        <A href="/guider/klaga-pa-operatoren">så klagar du på operatören</A>.
      </P>

      <H2 id="sim-kapning">Om numret kapas</H2>
      <P>
        Vid SIM-kapning, även kallat SIM-swap, lyckas en bedragare flytta ditt nummer till ett
        SIM-kort de kontrollerar. Det kan ske genom att de lurar operatören att skicka ett nytt
        SIM-kort eller eSIM. Då får bedragaren dina sms och samtal, och kan ta emot engångskoder.
      </P>
      <P>Tecken på att något är fel:</P>
      <UL>
        <li>Mobilen tappar plötsligt täckningen och visar ingen tjänst, utan förklaring.</li>
        <li>Du får besked om att ditt SIM-kort eller eSIM har bytts, utan att du bett om det.</li>
        <li>Du kan inte längre logga in på tjänster som skickar koder via sms.</li>
      </UL>
      <P>Gör så här direkt:</P>
      <OL>
        <li>Kontakta din operatör från en annan telefon och be dem spärra SIM-kortet.</li>
        <li>Ring din bank och be dem spärra kort och inloggningar.</li>
        <li>Byt lösenord till e-post och andra viktiga konton.</li>
        <li>Polisanmäl.</li>
      </OL>
      <P>
        Förebygg genom att använda en app för inloggning i stället för sms-koder där det går, och
        fråga din operatör vilket skydd som finns mot obehöriga SIM-byten. Läs också{" "}
        <A href="/guider/vad-ar-esim">vad är eSIM?</A>
      </P>

      <H2 id="fragor">Vanliga frågor</H2>
      <FaqAccordion items={FAQ} />
      <p className={KALLRAD}>
        Källor: lagen (2022:482) om elektronisk kommunikation, 4 kap. 12 §, läst 20 december 2026;
        PTS om spoofing, PTSFS 2024:2 och nya regler (12 juni 2026); Telekområdgivarna,
        bedrägerivarning (uppdaterad 23 oktober 2025); Tre om 7726 (27 november 2023); Telias
        pressmeddelanden 2024, 2025 och 2 december 2026; distansavtalslagen (2005:59), 2 kap. 3 a §.
      </p>
    </GuidePage>
  );
}
