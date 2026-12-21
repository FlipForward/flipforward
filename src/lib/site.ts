/**
 * Eén bron van waarheid voor bedrijfsgegevens, pakketten en FAQ.
 * Wordt gebruikt door de React-componenten én door de build (vite.config.ts)
 * voor JSON-LD, sitemap.xml en llms.txt. Pas hier aan, niet op meerdere plaatsen.
 */

export const SITE_URL = "https://flipforward.be";

export const business = {
  name: "FlipForward",
  owner: "Finn Vangronsveld",
  legalForm: "eenmanszaak",
  email: "finn@flipforward.be",
  enterpriseNumber: "1033.868.758",
  vatNumber: "BE 1033.868.758",
  vatNote: "Kleine onderneming onderworpen aan de bijzondere vrijstellingsregeling (btw-vrijgesteld)",
  street: "Middenakkers 26",
  postalCode: "2470",
  city: "Retie",
  country: "BE",
  countryName: "België",
  region: "Kempen, provincie Antwerpen",
  areaServed: ["Retie", "Kempen", "Provincie Antwerpen", "Vlaanderen", "België"],
  /** Gemeenten in de buurt (regio-tekst en structured data). Enkel echte werkregio, geen aparte pagina per gemeente. */
  towns: ["Retie", "Dessel", "Arendonk", "Mol", "Geel", "Kasterlee", "Oud-Turnhout", "Turnhout", "Herentals", "Balen"],
  kboUrl: "https://kbopub.economie.fgov.be/kbopub/zoeknummerform.html?nummer=1033868758",
} as const;

export const PRICE_NOTE =
  "FlipForward valt onder de vrijstellingsregeling voor kleine ondernemingen: er wordt geen btw aangerekend. De vermelde prijzen zijn eindprijzen.";

export type PackageId = "start" | "business" | "pro";

export interface Package {
  id: PackageId;
  name: string;
  audience: string;
  pages: string;
  features: string[];
  legal: string[];
  setup: number;
  setupFrom?: boolean;
  monthly: number;
  /** Huurformule: geen opstart, dit bedrag per maand vanaf het akkoord (zie RENT_MONTHS). Niet voor elk pakket. */
  rent?: number;
  monthlyNote?: string;
  highlight?: string;
}

/** Jaarlijkse betaling: per jaar vooruit, 1 maand gratis (11 maandbedragen voor 12 maanden). */
export const YEARLY_FREE_MONTHS = 1;
export const yearlyPrice = (p: Pick<Package, "monthly">) => p.monthly * (12 - YEARLY_FREE_MONTHS);

/**
 * Huurformule (beslissing Finn, 12/11/2026): geen opstartkost, een hoger maandbedrag dat loopt vanaf het akkoord (niet vanaf de
 * livegang), minimaal 24 maanden. Per jaar betalen = 1 maand gratis, zoals bij kopen. Ontwerp en code blijven van FlipForward.
 */
export const RENT_MONTHS = 24;
export const rentYearly = (rent: number) => rent * (12 - YEARLY_FREE_MONTHS);

export const packages: Package[] = [
  {
    id: "start",
    name: "Start",
    audience: "Zelfstandigen & kleine zaken",
    pages: "Tot 5 pagina's",
    features: [
      "Mobielvriendelijk design",
      "Contactformulier",
      "Goed vindbaar in Google",
      "Kleine aanpassingen tot 30 min/maand",
    ],
    legal: ["Privacyverklaring", "Wettelijke bedrijfsgegevens"],
    setup: 500,
    monthly: 50,
    rent: 100,
  },
  {
    id: "business",
    name: "Business",
    audience: "Kmo's die hun aanbod willen tonen",
    pages: "Tot 10 pagina's",
    features: [
      "Alles uit Start",
      "Meertalig (tot 2 talen)",
      "Zelf teksten aanpassen",
      "Gevonden in Google én in ChatGPT en co.",
      "Google Bedrijfsprofiel",
    ],
    legal: ["Privacyverklaring", "Wettelijke bedrijfsgegevens"],
    setup: 1500,
    monthly: 99,
    rent: 199,
    monthlyNote: "incl. 1 u aanpassingen/maand",
    highlight: "Aanrader",
  },
  {
    id: "pro",
    name: "Pro",
    audience: "Bedrijven met een assortiment of meerdere talen",
    pages: "Pagina's op maat",
    features: [
      "Alles uit Business",
      "3–4 talen (bv. NL/FR/EN/DE)",
      "Doorzoekbare catalogus / assortiment",
      "Offerte-aanvraag",
      "Vacaturepagina",
    ],
    legal: ["Privacyverklaring", "Wettelijke bedrijfsgegevens", "Pagina voor je B2B-voorwaarden"],
    setup: 3000,
    setupFrom: true,
    monthly: 149,
    monthlyNote: "incl. 2 u aanpassingen/maand + kwartaalrapport",
  },
];

/**
 * Vergelijkingstabel onder de pakketkaarten. Elke rij: [Start, Business, Pro].
 * true = inbegrepen, false = niet inbegrepen, tekst = specifieke waarde.
 */
export const comparison: { label: string; values: [string | boolean, string | boolean, string | boolean] }[] = [
  { label: "Ideaal voor", values: ["Eén dienst of zaak voorstellen", "Kmo met meerdere diensten", "B2B met assortiment of meerdere talen"] },
  { label: "Aantal pagina's", values: ["Tot 5", "Tot 10", "Op maat"] },
  { label: "Talen", values: ["1", "Tot 2", "3–4"] },
  { label: "Aanpassingen inbegrepen", values: ["30 min/maand", "1 u/maand", "2 u/maand"] },
  { label: "Zelf teksten aanpassen (CMS)", values: [false, true, true] },
  { label: "Vindbaarheid", values: ["Goed vindbaar in Google", "SEO + AI-zoekmachines", "SEO + AI-zoekmachines"] },
  { label: "Google Bedrijfsprofiel", values: [false, true, true] },
  { label: "Catalogus / assortiment", values: [false, false, true] },
  { label: "Offerte-aanvraag & vacatures", values: [false, false, true] },
  { label: "Kwartaalrapport", values: [false, false, true] },
  { label: "Huren zonder opstart", values: ["€ 100/maand", "€ 199/maand", false] },
];

export const includedInAll = [
  "Domeinnaam",
  "Hosting",
  "SSL-certificaat (het slotje)",
  "Back-ups",
  "Updates",
  "Beveiliging",
  "Een seintje als je site plat ligt",
];

export interface AddOn {
  name: string;
  price: string;
  description: string;
}

export const addOns: AddOn[] = [
  {
    name: "Fotografie",
    price: "€ 200 eenmalig",
    description:
      "1,5 uur shoot op locatie, 15–20 nabewerkte foto's, met onbeperkt gebruiksrecht voor je eigen marketing.",
  },
  {
    name: "Extra werk buiten pakket",
    price: "€ 75 per uur",
    description: "Nieuwe functies of aanpassingen die buiten je pakket of maandelijkse uren vallen, altijd na akkoord.",
  },
  {
    name: "Extra taal",
    price: "Op aanvraag",
    description: "Een bijkomende taal bovenop de talen in je pakket.",
  },
];

export const steps = [
  {
    title: "Kennismaking",
    text: "Een vrijblijvend gesprek over je zaak, je klanten en wat je website moet doen.",
  },
  {
    title: "Voorstel & demo",
    text: "Je krijgt een concreet voorstel met het passende pakket en een eerste ontwerp om te bekijken.",
  },
  {
    title: "Bouw",
    text: "Ik bouw je website in ± 2–6 weken, afhankelijk van het pakket en van hoe snel teksten en beelden klaar zijn.",
  },
  {
    title: "Live + onderhoud",
    text: "Je site gaat live op je eigen domein. Daarna hou ik ze elke maand in orde: updates, back-ups, beveiliging en je aanpassingen (30 min, 1 u of 2 u per maand, volgens je pakket).",
  },
];

/** Euro-bedrag als platte tekst (voor FAQ/structured data, staat vóór formatEuro gedefinieerd). */
const formatEuroText = (n: number) => "€ " + n.toLocaleString("nl-BE", { maximumFractionDigits: 0 });

export const faqs = [
  {
    q: "Wat is het gratis voorbeeld?",
    a: "Ik maak een voorbeeld van je nieuwe website met je eigen diensten, foto's en gegevens, meestal binnen een paar dagen. Het staat afgeschermd voor Google en is enkel voor jou. Het kost niets en je zit nergens aan vast.",
  },
  {
    q: "Wat kost een website laten maken?",
    a: `Bij FlipForward betaal je een eenmalige opstartkost en daarna een vast bedrag per maand voor hosting, onderhoud en aanpassingen: ${packages
      .map((p) => `${p.name} ${p.setupFrom ? "vanaf " : ""}${formatEuroText(p.setup)} + ${formatEuroText(p.monthly)} per maand`)
      .join(", ")}.`,
  },
  {
    q: "Kan ik een website huren zonder opstartkost?",
    a: `Ja, voor ${packages
      .filter((p) => p.rent)
      .map((p) => `${p.name} (${formatEuroText(p.rent!)} per maand)`)
      .join(" en ")}. Je betaalt geen opstartkost; het maandbedrag loopt vanaf je akkoord, voor minstens ${RENT_MONTHS} maanden. Betaal je per jaar, dan krijg je 1 maand gratis. Bij huren blijven het ontwerp en de code van FlipForward; je domeinnaam, teksten en foto's blijven van jou.`,
  },
  {
    q: "Hoe lang duurt het om een website te laten maken?",
    a: "Meestal 2 tot 6 weken, afhankelijk van het pakket en van hoe snel teksten en beelden klaar zijn.",
  },
  {
    q: "Ik heb al een website. Wat dan?",
    a: "Dan vertrek ik van wat er al staat: je teksten, foto's en wat goed werkt. Je houdt je domeinnaam; de nieuwe site komt pas online als jij ze goedkeurt.",
  },
  {
    q: "Wat moet ik zelf aanleveren?",
    a: "Je logo als je er een hebt, foto's van je werk en een paar zinnen over wat je doet. Met de teksten help ik je. Geen goede foto's? Dan kan ik langskomen voor een fotoshoot (€ 200).",
  },
  {
    q: "Waarom niet zelf met Wix of Jimdo?",
    a: "Dat kan, maar dan doe je alles zelf: het ontwerp, de teksten, gevonden worden in Google en de updates. Bij mij betaal je een vaste prijs en heb je er geen werk aan: je stuurt een mail en ik pas het aan.",
  },
  {
    q: "Wat is de minimale looptijd?",
    a: `12 maanden vanaf de livegang. Daarna is je abonnement maandelijks opzegbaar. Bij huren zonder opstartkost is dat ${RENT_MONTHS} maanden vanaf je akkoord.`,
  },
  {
    q: "Kan ik per jaar betalen?",
    a: `Ja. Betaal je het abonnement per jaar vooruit, dan krijg je 1 maand gratis: je betaalt 11 maanden en krijgt er 12. Voor Business is dat ${formatEuroText(yearlyPrice(packages[1]))} per jaar in plaats van 12 × ${formatEuroText(packages[1].monthly)}.`,
  },
  {
    q: "Van wie is het domein?",
    a: "Het domein staat op jouw naam. Ik regel de registratie en het technische beheer.",
  },
  {
    q: "Wat als ik wil stoppen?",
    a: "Je neemt je domeinnaam mee en krijgt je teksten, foto's en logo's terug. Het ontwerp en de code van de website blijven eigendom van FlipForward; een overname ervan is bespreekbaar.",
  },
  {
    q: "Kan ik zelf teksten aanpassen?",
    a: "Ja, vanaf het Business-pakket, via een eenvoudig beheersysteem. In het Start-pakket stuur je me een mail en pas ik het voor je aan.",
  },
  {
    q: "Werk je ook buiten Retie?",
    a: "Ja. Ik bouw websites voor ondernemers in heel de Kempen, zoals in Dessel, Arendonk, Mol, Geel, Kasterlee, Turnhout, Herentals en Balen, en ook verder in de provincie Antwerpen en Vlaanderen.",
  },
  {
    q: "Zijn de prijzen inclusief btw?",
    a: "FlipForward valt onder de vrijstellingsregeling voor kleine ondernemingen en rekent geen btw aan. De vermelde prijzen zijn dus eindprijzen.",
  },
];

export const formatEuro = (n: number) =>
  "€ " + n.toLocaleString("nl-BE", { maximumFractionDigits: 0 });

export const fullAddress = `${business.street}, ${business.postalCode} ${business.city}, ${business.countryName}`;
