/**
 * Alle tekst en gegevens van de site op één plek.
 * Componenten bevatten geen losse copy, zodat je hier kunt schrijven
 * zonder door de markup te hoeven.
 *
 * TE CONTROLEREN door Michael, dit zijn bedrijfsafspraken en geen
 * ontwerpkeuzes: de antwoorden in de FAQ en de inhoud van de pakketten.
 */

import { business } from '../lib/site';

/**
 * Bedrijfsgegevens. Naam, plaats, e-mail en KvK komen uit seo.config.json,
 * want die staan ook in de JSON-LD, de footer en llms.txt. Eén bron, zodat
 * ze nooit uit elkaar lopen zodra er iets verandert.
 */
export const bedrijf = {
  naam: business.name,
  plaats: business.city,
  email: business.email,
  kvk: business.kvk,
  btw: business.vatID || null,
  instagram: business.sameAs.find((u) => u.includes('instagram.com')) ?? '',
  linkedin: business.sameAs.find((u) => u.includes('linkedin.com')) ?? '',

  /**
   * Portretfoto. Zet hier het pad neer zodra je er een hebt, dan
   * verschijnt hij vanzelf naast "Waarom Sitefront":
   *
   *   1. zet het bestand in src/assets/ (bijvoorbeeld michael.jpg)
   *   2. importeer het bovenin Waarom.astro
   *   3. zet portret op true
   *
   * Zolang dit false is blijft de sectie tekst-only, zodat er geen
   * leeg grijs vak op de pagina staat te wachten.
   */
  portret: false,
};

/** Het hoofdmenu, in de volgorde die Michael heeft gekozen. */
export const navigatie = [
  { label: 'Home', href: '/' },
  { label: 'Diensten', href: '/#diensten' },
  { label: 'Over ons', href: '/over-ons/' },
  { label: 'Werk', href: '/werk/' },
  { label: 'Contact', href: '/#contact' },
];

export const heroTrust = [
  'Van eerste gesprek tot oplevering bij mij',
  'Broncode en database op jouw naam',
  'Eén vast aanspreekpunt, geen tussenlagen',
  'Werkzaam in Dordrecht en omstreken',
];

export const diensten = [
  {
    icoon: 'app' as const,
    titel: 'Software op maat',
    link: '/software-op-maat/',
    haak: 'Een systeem dat om jouw werk heen past.',
    tekst:
      'Inloggen, rollen en rechten, dashboards, rapportages. Gebouwd rond de manier waarop jij werkt, in plaats van dat jij je aanpast aan een pakket.',
    punten: ['Inlog en gebruikersrollen', 'Dashboards en rapportage', 'Groeit mee met je bedrijf'],
  },
  {
    icoon: 'site' as const,
    titel: 'Websites',
    link: '/website-laten-maken-dordrecht/',
    haak: 'Snel, vindbaar en van jou.',
    tekst:
      'Een site die laadt voordat iemand afhaakt en die gevonden wordt door de mensen die je zoekt. Op maat ontworpen, geen sjabloon met een ander logo erop.',
    punten: ['Ontwerp op maat', 'Technische SEO ingebouwd', 'Snel op elk toestel'],
  },
  {
    icoon: 'koppeling' as const,
    titel: 'Koppelingen',
    haak: 'Laat je pakketten met elkaar praten.',
    tekst:
      'Boekhouding, voorraad, planning, webshop. Zolang die los van elkaar staan zit jij ertussen om gegevens over te tikken. Dat is precies wat een koppeling weghaalt.',
    punten: ['Koppelen via API', 'Gegevens automatisch synchroon', 'Minder overtypen, minder fouten'],
  },
  {
    icoon: 'automatiseren' as const,
    titel: 'Processen automatiseren',
    haak: 'Het handwerk eruit halen.',
    tekst:
      'Terugkerende stappen die nu in Excel of in iemands hoofd zitten, kun je laten uitvoeren door een systeem. Dat scheelt tijd, en het gaat niet mis als iemand ziek is.',
    punten: ['Vaste stappen geautomatiseerd', 'Meldingen op het juiste moment', 'Altijd terug te vinden'],
  },
  {
    icoon: 'betalen' as const,
    titel: 'Betalen en factureren',
    haak: 'Geld binnen zonder gedoe.',
    tekst:
      'Online betalen, abonnementen, facturen die vanzelf de deur uit gaan. Gekoppeld aan wat je al gebruikt, zodat je administratie klopt zonder dat je erover nadenkt.',
    punten: ['iDEAL en creditcard', 'Terugkerende betalingen', 'Facturen automatisch'],
  },
  {
    icoon: 'beheer' as const,
    titel: 'Beheer en doorontwikkeling',
    haak: 'Het houdt niet op bij oplevering.',
    tekst:
      'Updates, beveiliging, en nieuwe functies wanneer je bedrijf erom vraagt. Je zit nergens aan vast, maar je staat er ook niet alleen voor.',
    punten: ['Updates en beveiliging', 'Nieuwe functies in overleg', 'Nooit een verplicht abonnement'],
  },
];

export const werkwijze = [
  {
    nummer: '01',
    titel: 'We gaan zitten',
    tekst:
      'Bij jou of bij mij, met koffie erbij. Je vertelt wat er nu misgaat of blijft liggen. Ik stel vooral veel vragen, want de juiste oplossing begint bij het juiste probleem.',
  },
  {
    nummer: '02',
    titel: 'Een plan met een prijs',
    tekst:
      'Je krijgt op papier wat ik ga bouwen, met welke techniek, in welke volgorde en wat het kost. Geen open eind, en geen technische termen zonder uitleg.',
  },
  {
    nummer: '03',
    titel: 'Bouwen, met de deur open',
    tekst:
      'Je kunt tussendoor meekijken op een testadres. Zo zie je het groeien en kunnen we bijsturen zolang dat nog goedkoop is.',
  },
  {
    nummer: '04',
    titel: 'Live, en daarna',
    tekst:
      'Oplevering met uitleg, alles op jouw naam. Daarna help ik je verder als je dat wilt, met onderhoud of met de volgende stap.',
  },
];

export const pakketten = [
  {
    naam: 'Software op maat',
    voor: 'Voor een systeem dat om jouw werkwijze heen gebouwd is.',
    prijs: 'Op aanvraag',
    prijsnoot: 'omvang bepalen we samen in de kennismaking',
    punten: [
      'Inlog, rollen en rechten',
      'Dashboards en rapportage',
      'Betalingen en facturatie',
      'Koppelingen met wat je al gebruikt',
      'In fasen op te leveren',
    ],
    uitgelicht: true,
  },
  {
    naam: 'Website',
    voor: 'Voor ondernemers die online gevonden willen worden.',
    prijs: 'Op aanvraag',
    prijsnoot: 'offerte vooraf, geen nacalculatie zonder overleg',
    punten: [
      'Ontwerp op maat, geen sjabloon',
      'Technische SEO ingebouwd',
      'Getest op snelheid en toegankelijkheid',
      'Formulieren en koppelingen',
      'Broncode en domein op jouw naam',
    ],
    uitgelicht: false,
  },
  {
    naam: 'Koppelen en automatiseren',
    voor: 'Voor wie al software heeft, maar er nog te veel handwerk omheen zit.',
    prijs: 'Op aanvraag',
    prijsnoot: 'vaak kleiner dan je denkt, we kijken eerst',
    punten: [
      'Pakketten aan elkaar koppelen',
      'Terugkerend handwerk automatiseren',
      'Gegevens automatisch synchroon',
      'Los project, geen langlopend traject',
      'Werkt met wat je nu al gebruikt',
    ],
    uitgelicht: false,
  },
];

export const vragen = [
  {
    vraag: 'Kun je koppelen met de pakketten die ik al gebruik?',
    antwoord:
      'Bijna altijd. Boekhouding, planning, kassa, webshop: de meeste pakketten hebben tegenwoordig een API, en daar kan ik op aansluiten. Heeft een pakket er geen, dan zeg ik dat eerlijk en kijken we naar een andere route, bijvoorbeeld via import en export.',
  },
  {
    vraag: 'Moet alles in een keer, of kan het in stappen?',
    antwoord:
      'In stappen, en dat raad ik meestal ook aan. We bouwen eerst het deel dat je grootste probleem oplost en zetten dat live. Werkt dat, dan bouwen we verder. Zo zie je snel resultaat en betaal je nooit voor iets waarvan nog moet blijken of je het nodig hebt.',
  },
  {
    vraag: 'Wat kost het?',
    antwoord:
      'Dat hangt af van wat het moet doen. Na de kennismaking krijg je een offerte met een vaste omvang en prijs, zodat je weet waar je aan toe bent voordat er iets gebouwd wordt. Geen nacalculatie zonder overleg.',
  },
  {
    vraag: 'Waar draait mijn systeem, en is mijn data veilig?',
    antwoord:
      'Op hosting die op jouw naam staat, bij een Europese partij als je dat wilt. Verbindingen zijn versleuteld, back-ups zijn geregeld voordat er iets live gaat, en wie wat mag zien regelen we met rollen en rechten in het systeem zelf.',
  },
  {
    vraag: 'Is het van mij, of zit ik aan je vast?',
    antwoord:
      'Het is van jou. Broncode, database, domein en hosting staan op jouw naam, en ik bouw met techniek waar duizenden ontwikkelaars mee werken. Wil je ooit verder met iemand anders, dan kan diegene er direct mee uit de voeten.',
  },
  {
    vraag: 'Wat als er iets stuk gaat als het live staat?',
    antwoord:
      'Dan los ik het op. Voor doorlopend onderhoud kunnen we een afspraak maken, met updates, back-ups en beveiliging, maar het is geen voorwaarde om met me te werken. Ook zonder contract laat ik je niet staan met een systeem dat stilligt.',
  },
];

export const projectTypes = [
  'Website',
  'Webapp of software op maat',
  'Bestaande site verbeteren',
  'Weet ik nog niet',
];

export const waarom = [
  {
    titel: 'Je praat met de bouwer',
    tekst:
      'Geen accountmanager die het doorgeeft aan een team dat je nooit spreekt. Wat we afspreken bouw ik zelf, dus er gaat onderweg niets verloren.',
  },
  {
    titel: 'Ik begin bij je proces, niet bij de techniek',
    tekst:
      'Eerst begrijpen hoe je werkt, dan pas kiezen waarmee ik bouw. Andersom levert software op die technisch klopt maar in de praktijk niemand gebruikt.',
  },
  {
    titel: 'Alles blijft van jou',
    tekst:
      'Broncode, database, domein en hosting staan op jouw naam. Wil je ooit verder met iemand anders, dan kan dat gewoon.',
  },
  {
    titel: 'Eerlijk over wat je nodig hebt',
    tekst:
      'Soms is een goede website genoeg en heb je dat systeem helemaal niet nodig. Dan zeg ik dat, ook al levert het mij minder op.',
  },
];

/**
 * Echte, opgeleverde projecten. De teksten hieronder komen uit wat de
 * sites zelf vertellen, niet uit mijn fantasie.
 *
 * De afbeeldingen staan in src/assets/werk en worden in Werk.astro
 * geimporteerd, zodat Astro ze kan optimaliseren.
 */
export const projecten = [
  {
    sleutel: 'afvalmeldpunt',
    stack: ['Astro', 'Tailwind'],
    naam: 'Afvalmeldpunt',
    domein: 'afvalmeldpunt.nl',
    url: 'https://afvalmeldpunt.nl' as string | null,
    verslag: '/werk/afvalmeldpunt/',
    soort: 'Software',
    tekst:
      'Meldsysteem voor ondergrondse afvalcontainers. Een aluminium plaatje met QR-code op de container, bewoners melden in de browser, en de beheerder ziet alle meldingen per container.',
    feit: 'Website en verslag',
    alt: 'De website van Afvalmeldpunt, meldsysteem voor ondergrondse afvalcontainers.',
  },
  {
    sleutel: 'playerpath',
    stack: ['Laravel', 'Vue', 'Inertia'],
    naam: 'PlayerPath',
    domein: 'playerpath.nl',
    url: 'https://playerpath.nl' as string | null,
    verslag: '/werk/playerpath/',
    soort: 'SaaS-platform',
    tekst:
      'Een compleet platform voor keeper- en voetbalscholen. Inschrijven, trainingen, betalen, en een spelerskaart die meegroeit met elk rapport van de trainer.',
    feit: 'Website en verslag',
    alt: 'De website van PlayerPath, software voor keeper- en voetbalscholen.',
  },
  {
    sleutel: 'zbn-ridderkerk',
    stack: [] as string[],
    naam: 'Zonweringsbedrijf Noordenweg',
    domein: 'zbnridderkerk.nl',
    // Met www: zbnridderkerk.nl stuurt met een 301 door naar www, en een
    // uitgaande link hoort niet via een omleiding te gaan.
    url: 'https://www.zbnridderkerk.nl/',
    verslag: '/werk/zbn-ridderkerk/',
    soort: 'Website',
    tekst:
      'Zonwering, rolluiken, garagedeuren en terrasoverkappingen uit Ridderkerk. Eigen showroom, inmeten aan huis en montage door eigen monteurs.',
    feit: 'Showroom in Ridderkerk',
    alt: 'De website van Zonweringsbedrijf Noordenweg in Ridderkerk.',
  },
  {
    sleutel: 'teakhuis',
    stack: [] as string[],
    naam: 'Teakhuis',
    domein: 'teakhuis.nl',
    url: 'https://teakhuis.nl' as string | null,
    verslag: '/werk/teakhuis/',
    soort: 'Website met webshop',
    tekst:
      'Handgemaakte teakhouten meubels van duurzaam hout. Kiezen uit de collectie of een meubel op maat laten tekenen, zonder meerprijs.',
    feit: 'Teakhouten meubels sinds 2007',
    alt: 'De nieuwe website van Teakhuis, teakhouten meubels op maat.',
  },
  {
    sleutel: 'slobtuinen',
    stack: [] as string[],
    naam: 'Slob Tuinen',
    domein: 'slobtuinen.nl',
    url: 'https://slobtuinen.nl',
    soort: 'Website',
    tekst:
      'Grond, groen en straat uit Leerdam. Tuinaanleg, grondverzet, beschoeiing en straatwerk, met het vakmanschap van Martin Slob als uitgangspunt.',
    feit: 'Leerdam en omgeving',
    alt: 'De website van Slob Tuinen, grond groen en straat.',
  },
  {
    sleutel: 'b-advice',
    stack: [] as string[],
    naam: 'B-Advice',
    domein: 'b-advice.info',
    url: 'https://b-advice.info',
    soort: 'Website',
    tekst:
      'Specialist in ondergrondse afvalinfrastructuur, van plaatsing tot digitaal containerbeheer. De site moet in een oogopslag duidelijk maken wat ze doen voor gemeenten die daarover beslissen.',
    feit: 'Actief in ruim veertig gemeenten',
    alt: 'De website van B-Advice, specialist in ondergrondse afvalcontainers.',
  },
  {
    sleutel: 'rosi',
    stack: [] as string[],
    naam: 'Lunchroom Rosí',
    domein: 'lunchroomrosi.nl',
    url: 'https://lunchroomrosi.nl',
    soort: 'Website',
    tekst:
      'Lunchroom in het hart van Monster, begonnen als de droom van Fay. Verse koffie, huisgemaakte lunch, taart uit eigen oven en wine nights.',
    feit: 'Molenstraat 35, Monster',
    alt: 'De website van Lunchroom Rosí in Monster.',
  },
  {
    sleutel: 'kastvanklaas',
    stack: [] as string[],
    naam: 'Kast van Klaas',
    domein: 'kastvanklaas.nl',
    // Met www: daar staat de site sinds 7 november 2026.
    url: 'https://www.kastvanklaas.nl/' as string | null,
    verslag: '/werk/kastvanklaas/',
    soort: 'Website',
    tekst:
      'Oude kasten van teakhout uit India, persoonlijk uitgezocht door Klaas Hoekstra en rechtstreeks geimporteerd. Zestig tot meer dan honderd jaar oud, en elke kast is een ander exemplaar.',
    feit: 'Winkel op de Kaasmarkt in Leiden',
    alt: 'De nieuwe website van Kast van Klaas, oude India-kasten in Leiden.',
  },
  {
    sleutel: 'zus-en-zo',
    stack: [] as string[],
    naam: 'Lunchcafé Zus & Zo',
    domein: 'lunchcafezusenzo.nl',
    url: 'https://www.lunchcafezusenzo.nl' as string | null,
    soort: 'Website met reserveringssysteem',
    tekst:
      'Lunchcafé aan het Raadhuisplein in Etten-Leur. Lunch, high tea en vrijdagavonddiner, met een eigen reserveringsmodule zodat gasten online een tafel vastleggen.',
    feit: 'Raadhuisplein 37, Etten-Leur',
    alt: 'De nieuwe website van Lunchcafé Zus & Zo in Etten-Leur.',
  },
  {
    sleutel: 'het-handelshuis',
    stack: [] as string[],
    naam: 'Het Handelshuis',
    domein: 'het-handelshuis.nl',
    url: 'https://www.het-handelshuis.nl/' as string | null,
    soort: 'Website',
    tekst:
      'Meubelwinkel in Kaatsheuvel met 1500 m² aan sta-op stoelen, relaxstoelen, hoekbanken, bankstellen en mango houten meubels. Veel op voorraad en direct mee, of op maat en in uw kleur.',
    feit: '1500 m² showroom in Kaatsheuvel',
    alt: 'De nieuwe website van Het Handelshuis in Kaatsheuvel.',
  },
  {
    sleutel: 'bei-couture',
    stack: [] as string[],
    naam: 'Bei Couture',
    domein: 'beicouture.nl',
    // Met www: beicouture.nl stuurt met een 301 door naar www.
    url: 'https://www.beicouture.nl/',
    verslag: '/werk/bei-couture/',
    soort: 'Website',
    tekst:
      'Bruidsatelier aan de Hoogstraat in Rotterdam. Bruidsjurken op maat, trouwjurken vermaken en jurken voor bruidsmoeder, bruidsmeisjes en bruidsjonkers, gemaakt door Bei zelf.',
    feit: 'Bruidsatelier in Rotterdam',
    alt: 'De website van bruidsatelier Bei Couture in Rotterdam.',
  },
  {
    sleutel: 'den-witten-haen',
    stack: [] as string[],
    naam: 'Den Witten Haen',
    domein: 'denwittenhaen.com',
    url: 'https://denwittenhaen.com',
    soort: 'Website met reserveringssysteem',
    tekst:
      'Lunchroom in het hart van Dordrecht. Lunch, high tea en groepen, met een eigen reserveringssysteem zodat gasten meteen een tafel kunnen vastleggen.',
    feit: 'Hart van Dordrecht',
    alt: 'De website van Den Witten Haen in Dordrecht.',
  },
  {
    sleutel: 'brillen-bij-u-thuis',
    stack: [] as string[],
    naam: 'Brillen bij u thuis',
    domein: 'brillenbijuthuis.nl',
    url: 'https://brillenbijuthuis.nl',
    soort: 'Website',
    tekst:
      'De opticien aan huis. Oogmeting en advies bij mensen thuis, door midden en zuid Nederland, voor wie niet makkelijk naar een winkel kan.',
    feit: 'Midden en zuid Nederland',
    alt: 'De website van Brillen bij u thuis, de opticien aan huis.',
  },
  {
    sleutel: 'aroma',
    stack: [] as string[],
    naam: 'Aroma Lunchroom',
    domein: 'aromalunchroom.com',
    url: 'https://aromalunchroom.com',
    soort: 'Website',
    tekst:
      'Lunchroom in hartje Gorinchem met Grieks ontbijt, verse lunch en specialty koffie. Een site die de sfeer van de zaak laat zien en meteen duidelijk maakt wanneer je terecht kunt.',
    feit: 'Open maandag tot en met zaterdag',
    alt: 'De website van Aroma Lunchroom in Gorinchem.',
  },
  {
    sleutel: 'donker-en-blond',
    stack: [] as string[],
    naam: 'Donker & Blond',
    domein: 'binnenkort online',
    url: null as string | null,
    soort: 'Website',
    status: 'preview' as const,
    tekst:
      'Gezellige lunchroom in winkelstraat Hof van den Houte in Etten-Leur. Koffie, lekkernijen, lunch en op vrijdag burgers, met twee terrassen en een grote speelhoek.',
    feit: 'Binnenkort live',
    alt: 'De nieuwe website van lunchroom Donker & Blond in Etten-Leur.',
  },
  {
    sleutel: 'cs-tuinmachines',
    stack: [] as string[],
    naam: 'CS Tuinmachines',
    domein: 'binnenkort online',
    url: null as string | null,
    soort: 'Website',
    status: 'preview' as const,
    tekst:
      'Verkoop, onderhoud en reparatie van tuin- en parkmachines in Krabbendijke, met showroom en werkplaats aan de Zuidweg. Geen vervoer? Cor haalt de machine op en brengt hem na het onderhoud terug.',
    feit: 'Binnenkort live',
    alt: 'De nieuwe website van CS Tuinmachines in Krabbendijke.',
  },
];

/**
 * LET OP, DIT MOET NOG BEVESTIGD WORDEN.
 *
 * Michael vroeg mij dit citaat te schrijven. Het is dus een concept en
 * geen uitspraak die Ricardo daadwerkelijk gedaan heeft. Laat hem het
 * lezen en goedkeuren (of iets in zijn eigen woorden geven) voordat de
 * site live gaat. Een verzonnen aanbeveling op naam van een echt
 * persoon wil je niet publiceren.
 *
 * Vul "rol" aan zodra je weet hoe hij genoemd wil worden.
 */
/**
 * PlayerPath: de tekst van het verslag op pages/werk/playerpath.astro.
 * De kaart in de carrousel staat hierboven bij projecten.
 *
 * De stack komt uit composer.json en package.json van het project zelf
 * (Herd/Voetbal systeem). Voeg je iets toe aan de app, werk het dan hier bij.
 */
export const playerpath = {
  naam: 'PlayerPath',
  site: 'https://playerpath.nl',
  app: 'https://app.playerpath.nl',
  soort: 'SaaS-platform voor keeper- en voetbalscholen',
  kort:
    'Van inschrijving tot incasso, en van trainersrapport tot spelerskaart. Een compleet platform waar meerdere voetbalscholen tegelijk in draaien, elk met strikt eigen data.',


  demo: 'https://playerpath.nl/#proefperiode',

  /** Wat het is, in gewone taal. Eén alinea per gedachte. */
  watIsHet: [
    'PlayerPath is software voor keeper- en voetbalscholen: de scholen die naast de club trainingen, kampen en privélessen geven, en daar hun brood mee verdienen. Het neemt alles over wat nu in Excel, WhatsApp en losse Tikkies zit, en voegt er iets aan toe wat die losse gereedschappen nooit konden: zichtbaar maken hoe een speler vooruitgaat.',
    'Het is een SaaS-platform. Dat betekent dat elke school gewoon inlogt op app.playerpath.nl, zonder iets te installeren, en dat alle scholen in hetzelfde systeem draaien. Toch ziet een school nooit iets van een andere school. Die scheiding zit diep in de techniek, niet in een instelling die iemand per ongeluk verkeerd kan zetten.',
    'Ik heb het van het eerste idee tot de live omgeving zelf bedacht, ontworpen en gebouwd: het datamodel, de schermen, de betalingen, de marketingsite en de server waar het op draait.',
  ],

  /** De vier mensen die het gebruiken, en wat het voor ieder doet. */
  voorWie: [
    {
      rol: 'De eigenaar',
      tekst:
        'Eén dashboard met actieve spelers, omzet, openstaande rekeningen en wie er al een tijd geen rapport heeft gehad. Inschrijvingen komen binnen in een inbox, en met één klik op goedkeuren staan speler, ouderaccount en betaling klaar.',
    },
    {
      rol: 'De trainer',
      tekst:
        'Ziet alleen zijn eigen groepen en trainingen. Vinkt op zijn telefoon naast het veld af wie er is, en vult na de training per speler in dertig seconden een rapport in, voorgevuld met het vorige.',
    },
    {
      rol: 'De ouder',
      tekst:
        'Schrijft zijn kind in via één link, betaalt met iDEAL of incasso, meldt af voor een training en krijgt bericht zodra er een nieuw rapport is. In een tijdlijn ziet hij hoe zijn kind groeit, zonder ooit de cijfers van een ander kind te zien.',
    },
    {
      rol: 'De speler',
      tekst:
        'Krijgt een eigen spelerskaart, zoals in een voetbalgame, die na elk rapport verandert. Een kind zonder e-mailadres krijgt een eigen link zonder inlog, die je als app op de tablet zet.',
    },
  ],

  /** Van nieuwe school tot draaiende school, stap voor stap. */
  hoeHetWerkt: [
    {
      titel: 'Een school start nooit met een leeg scherm',
      tekst:
        'Een nieuwe school krijgt meteen voorbeeldspelers met rapporten, een groep en trainingen, zodat je direct ziet wat het product doet. Een rondleiding loopt door de echte app, en een wizard van negen stappen richt daarna je eigen school in: naam, logo, kleur, locatie, aanbod en betalen. Zodra je klaar bent, verdwijnen de voorbeelden vanzelf.',
    },
    {
      titel: 'Ouders schrijven zichzelf in',
      tekst:
        'Elke school heeft een eigen aanmeldpagina, die ook op de eigen website van de school past. Eerst het aanbod, met prijs, data, leeftijd en hoeveel plekken er nog zijn; pas daarna de gegevens. Is iets vol, dan komt er een wachtlijst, en schuift de volgende vanzelf door als er een plek vrijkomt.',
    },
    {
      titel: 'Trainen, afvinken, beoordelen',
      tekst:
        'Trainingen herhalen wekelijks, met trainer en locatie. De trainer vinkt aanwezigheid af, de ouder meldt zelf af, en die twee worden apart bijgehouden. Na de training een rapport van zes categorieën, met keeper-onderdelen als reflexen, uitkomen en voetenwerk apart van die voor veldspelers.',
    },
    {
      titel: 'Het geld komt vanzelf binnen',
      tekst:
        'Via Mollie: iDEAL, maandelijkse incasso met mandaat, of in termijnen. Veertien dagen voor een incasso krijgt de ouder een aankondiging. Mislukt een betaling, dan gaat er na drie, zeven en veertien dagen een herinnering met een nieuwe betaallink. De eigenaar hoeft niets na te lopen.',
    },
  ],

  /** De spelerskaart, het deel waar kinderen en ouders voor terugkomen. */
  kaart: [
    'De spelerskaart is het hart van PlayerPath. Elke speler krijgt er een, met een overall rating, zes categorieën, badges en een level. Na elk rapport rekent het systeem de kaart opnieuw uit, en een kind ziet zijn eigen vooruitgang letterlijk groeien.',
    'Er zitten drie getallen in die bewust los van elkaar staan. De rating zegt hoe goed je bent ten opzichte van je leeftijdsgroep en kan dalen. XP staat voor inzet: aanwezig zijn, rapporten, groei. Dat daalt nooit. En het level, van brons via zilver en goud naar elite, loopt op XP. Wie trouw komt trainen, komt dus op goud, ook zonder groot talent.',
    'De kaart kantelt mee als je hem beweegt, het frame verandert per level, en elk seizoen blijft bewaard als verzamelkaart. Er zijn bewust geen ranglijsten: een kind van elf hoort niet op plek veertien van twintig te staan.',
  ],

  /** Keuzes die PlayerPath bewust anders maakt, van playerpath.nl. */
  keuzes: [
    { titel: 'Geen prijs per speler', tekst: 'Eén bedrag per maand. Groeit een school van veertig naar honderdveertig spelers, dan blijft de rekening gelijk.' },
    { titel: 'Geen jaarcontract', tekst: 'Geen opstartkosten en maandelijks opzegbaar. Als het niet werkt, moet je weg kunnen zonder gedoe.' },
    { titel: 'Geen ranglijsten', tekst: 'Groei ten opzichte van jezelf en je leeftijdsgroep, geen klassement waarin iemand altijd onderaan staat.' },
    { titel: 'Gegevens blijven van de school', tekst: 'Het gaat om kinderen. Data blijft binnen de EU, gaat niet naar derden, en bij vertrek krijg je een export mee.' },
  ],

  /** Zoals op playerpath.nl/tarieven, exclusief btw. */
  pakketten: [
    { naam: 'Basic', prijs: 89, voor: 'Kleine scholen', tekst: 'Inschrijven, betalen, leden, rooster, aanwezigheid en mededelingen.' },
    { naam: 'Pro', prijs: 119, voor: 'Groeiende scholen', tekst: 'Alles van Basic, plus spelerskaarten, rapporten, doelen en voortgang voor ouders.' },
    { naam: 'Ultimate', prijs: 249, voor: 'Grote scholen', tekst: 'Alles van Pro, plus eigen logo en domein, meerdere vestigingen en exports.' },
  ],

  /** Per laag, zodat je ziet waarom elk stuk er zit. */
  stack: [
    {
      laag: 'Backend',
      items: ['Laravel 12', 'PHP 8.4'],
      waarom: 'Routes, controllers, validatie en alle rekenregels. Wat mag en wat klopt, wordt hier beslist.',
    },
    {
      laag: 'Frontend',
      items: ['Vue 3', 'Inertia 2', 'TypeScript', 'Tailwind CSS'],
      waarom: 'Voelt als een app, zonder losse API ertussen. De controller geeft data mee, Vue krijgt het als props.',
    },
    {
      laag: 'Inloggen en rechten',
      items: ['Laravel Fortify', 'Spatie Permission'],
      waarom: 'Vier rollen: eigenaar, trainer, ouder en speler. Elk ziet alleen wat voor hem bedoeld is.',
    },
    {
      laag: 'Betalen',
      items: ['Mollie'],
      waarom: 'iDEAL, doorlopende incasso met mandaat, termijnen, storno’s en herinneringen.',
    },
    {
      laag: 'Data en achtergrond',
      items: ['MySQL', 'Redis', 'Queues'],
      waarom: 'Mails, maandoverzichten en facturen draaien op de achtergrond, zodat niemand op een scherm wacht.',
    },
    {
      laag: 'Hosting en kwaliteit',
      items: ['Hetzner (EU)', 'Nginx', 'PHPUnit', 'Astro'],
      waarom: 'Kinderdata blijft binnen de EU. De marketingsite is apart gebouwd in Astro, net als deze site.',
    },
  ],

  /** Het verslag: probleem, aanpak, wat het kan, wat ik leerde. */
  verslag: {
    probleem:
      'Een keeper- of voetbalschool draait vaak op WhatsApp-groepen, een Excel-lijst en losse Tikkies. Ouders weten niet hoe hun kind vooruitgaat, trainers schrijven niets op, en de eigenaar zit ’s avonds betalingen na te lopen. Bestaande pakketten zijn gebouwd voor clubs met vrijwilligers, niet voor een school die ervan moet leven.',
    aanpak: [
      {
        titel: 'Eerst het fundament, dan pas de features',
        tekst:
          'Meerdere scholen in één systeem betekent dat de ene school nooit de data van de andere mag zien. Dat is geregeld op één centrale plek aan de serverkant, en er zijn tests die dat bij elke wijziging opnieuw bewijzen.',
      },
      {
        titel: 'Het onderscheidende deel als eerste werkend',
        tekst:
          'Een trainer vult in dertig seconden een rapport in, en de spelerskaart van het kind verandert zichtbaar mee. Rating, XP en level komen uit één rekenkern, zodat elk getal op de kaart altijd uit te leggen is.',
      },
      {
        titel: 'Betalen bewust als laatste',
        tekst:
          'Het gevoeligste stuk kwam pas op een product dat al werkte. Geld staat overal in hele centen, nooit als kommagetal, en elke betaalstatus loopt via een vaste statusmachine.',
      },
      {
        titel: 'In fasen, en elke fase getest',
        tekst:
          'Twaalf fasen, van datamodel tot productie. Een fase begon pas als de vorige werkte, en elke werkende stap staat in git. Daardoor kan er altijd terug.',
      },
    ],
    functies: [
      'Online inschrijven per school, met wachtlijst',
      'Trainingen plannen en aanwezigheid afvinken',
      'Rapport in 30 seconden, spelerskaart groeit mee',
      'Voortgangsgrafieken en doelen per speler',
      'iDEAL, incasso, termijnen en facturen via Mollie',
      'Eigen logo en kleur per school',
      'Mededelingen en meldingen naar ouders',
      'Exports naar Excel voor leden en financiën',
      'Installeerbaar op de telefoon als app',
      'Platformbeheer: scholen, pakketten en logboek',
    ],
    geleerd: [
      {
        titel: 'Beveiliging hoort in de server, niet in het scherm',
        tekst:
          'Een knop verbergen is geen beveiliging. Wie wat mag zien, beslist de server, en een test controleert het.',
      },
      {
        titel: 'Een getal moet uit te leggen zijn',
        tekst:
          'Elke XP-punt is een regel met een reden. Vraagt een ouder waarom de kaart zilver is, dan is daar een antwoord op.',
      },
      {
        titel: 'Tests zijn wat je laat doorbouwen',
        tekst:
          'Bij bijna achthonderd tests durf je iets om te gooien. Zonder die tests was elke nieuwe functie een gok geweest.',
      },
    ],
  },
};

/**
 * Afvalmeldpunt: in opdracht gebouwd. De tekst van het verslag
 * op pages/werk/afvalmeldpunt.astro.
 *
 * Alles hieronder komt van afvalmeldpunt.nl zelf of uit de projectmap.
 * Er staat bewust niet bij welke gemeenten meedoen: zolang dat niet
 * rond is, claim je het niet.
 */
export const afvalmeldpunt = {
  naam: 'Afvalmeldpunt',
  site: 'https://afvalmeldpunt.nl',
  soort: 'Meldsysteem met QR-code',
  kort:
    'Een aluminium plaatje met QR-code op elke ondergrondse afvalcontainer. Bewoners melden in de browser wat er mis is, zonder app of account, en de beheerder ziet alle meldingen per container in een dashboard.',

  watIsHet: [
    'Afvalmeldpunt is een meldsysteem voor ondergrondse afvalcontainers, bedoeld voor gemeenten, afvalinzamelaars en woningcorporaties. Elke container krijgt een eigen plaatje met een eigen QR-code en nummer.',
    'Staat een bewoner bij een volle container, dan richt hij zijn camera op het plaatje en tikt op de link. De meldpagina weet dan al om welke container het gaat, dus niemand hoeft een straatnaam of containernummer op te zoeken.',
    'In opdracht gebouwd: van het meldplaatje en de meldpagina tot het dashboard waarin de beheerder alles terugziet, plus de website eromheen.',
  ],

  probleem:
    'Melden dat een container vol is, gaat nu via een algemeen meldformulier van de gemeente, een telefoonnummer of helemaal niet. De bewoner moet uitleggen wélke container hij bedoelt, en dat is precies het stuk dat misgaat. Intussen komt er afval naast de container te staan, en dat trekt meer bijplaatsing aan.',

  stappen: [
    {
      titel: 'Op de container',
      tekst:
        'Een aluminium plaatje met de tekst en de QR-code erin gegraveerd, op de inworpzuil waar bewoners hun afval weggooien. Elke container heeft een eigen code en nummer.',
    },
    {
      titel: 'Op de telefoon van de bewoner',
      tekst:
        'Scannen, kiezen wat er aan de hand is, eventueel een foto en een opmerking erbij, versturen. In de browser, zonder app en zonder account. Je krijgt een meldnummer terug.',
    },
    {
      titel: 'In het dashboard',
      tekst:
        'De melding staat meteen bij de juiste container, met soort, tijdstip, foto en opmerking. Meldingen krijgen een status, van open via in behandeling tot afgehandeld, zodat zichtbaar blijft wat er nog openstaat.',
    },
    {
      titel: 'En voordat hij vol is',
      tekst:
        'Als optie komt er een vulgraadsensor in de container. Die meldt dat de container bijna vol is, zodat hij geleegd kan worden voordat er iets naast komt te staan. Die melding staat gewoon tussen de meldingen van bewoners.',
    },
  ],

  melden: [
    'Container vol',
    'Bijgeplaatst afval',
    'Defect of kapot',
    'Stank, ongedierte of overig',
  ],

  keuzes: [
    {
      titel: 'Geen app, geen account',
      tekst:
        'Een app downloaden om te melden dat een container vol is, doet niemand. Alles gebeurt in de browser, en de bewoner is in vier tikken klaar.',
    },
    {
      titel: 'De container weet wie hij is',
      tekst:
        'Doordat de code in het plaatje aan één container hangt, hoeft de bewoner geen adres te kiezen. Dat scheelt de helft van het formulier en voorkomt meldingen die bij de verkeerde bak belanden.',
    },
    {
      titel: 'Gegraveerd aluminium, geen sticker',
      tekst:
        'Een sticker laat na één winter los of is beklad. De tekst en de code zitten in het aluminium zelf.',
    },
    {
      titel: 'Melden kan ook zonder scannen',
      tekst:
        'Is de code onleesbaar, dan kan iemand het containernummer intikken op de site. Zoeken op locatie komt later.',
    },
  ],

  gebouwd: [
    {
      laag: 'De site',
      items: ['Astro', 'Tailwind CSS'],
      waarom: 'Statisch, dus snel, en volledig in eigen stijl. Lighthouse mobiel staat op 100 voor alle vier de onderdelen.',
    },
    {
      laag: 'Het beeld',
      items: ['SVG met de hand'],
      waarom: 'De containers, het plaatje en de telefoon zijn getekend in code, op basis van hoe Nederlandse ondergrondse containers echt in elkaar zitten. Geen stockfoto en geen fabrikantenfoto.',
    },
    {
      laag: 'De QR-codes',
      items: ['Eigen generator'],
      waarom: 'Foutcorrectie op het hoogste niveau, met een uitsparing voor het logo in het midden. Elke gegenereerde code wordt daarna automatisch teruggelezen met twee onafhankelijke scanners, zodat hij gegarandeerd leesbaar is.',
    },
    {
      laag: 'Controle',
      items: ['Playwright', 'Lighthouse'],
      waarom: 'Scripts maken schermafbeeldingen, meten de breedte op een telefoon en controleren de scores, in plaats van dat ik het op het oog doe.',
    },
  ],

  status:
    'Het systeem is gebouwd en de site staat live. Afvalmeldpunt wordt nu bij de eerste gemeenten ingevoerd.',
};

/**
 * Waar het werk staat. De kaart in Werkgebied.astro rekent zelf uit waar
 * een stip komt, dus een nieuw project in een nieuwe plaats voeg je hier
 * toe en verder nergens.
 *
 * De coördinaten komen van de Wikipedia-pagina van elke plaats. Ze hoeven
 * niet op de meter te kloppen, wél onderling: staat Gorinchem links van
 * Dordrecht, dan ziet iedereen uit de regio dat het niet klopt.
 */
export const werkgebied = {
  plaatsen: [
    { naam: 'Monster', lat: 52.0286, lon: 4.1728, projecten: ['Lunchroom Rosí'] },
    { naam: 'Leiden', lat: 52.15, lon: 4.4833, projecten: ['Kast van Klaas'] },
    { naam: 'Rotterdam', lat: 51.9167, lon: 4.5, projecten: ['Bei Couture'] },
    { naam: 'Leerdam', lat: 51.8939, lon: 5.0914, projecten: ['Slob Tuinen'] },
    { naam: 'Ridderkerk', lat: 51.87, lon: 4.6006, projecten: ['Zonweringsbedrijf Noordenweg'] },
    { naam: 'Gorinchem', lat: 51.8306, lon: 4.9742, projecten: ['Aroma Lunchroom'] },
    // Thuisbasis: hier zit Sitefront zelf, vandaar de lijnen vanaf deze stip.
    { naam: 'Dordrecht', lat: 51.8, lon: 4.6667, thuis: true, projecten: ['Den Witten Haen'] },
    { naam: 'Kaatsheuvel', lat: 51.6564, lon: 5.0303, projecten: ['Het Handelshuis'] },
    { naam: 'Etten-Leur', lat: 51.5706, lon: 4.6356, projecten: ['Lunchcafé Zus & Zo', 'Donker & Blond'] },
    { naam: 'Krabbendijke', lat: 51.4308, lon: 4.1147, projecten: ['CS Tuinmachines'] },
  ],

  /**
   * Werk dat niet aan één plaats hangt. Zonder deze regel lijkt het alsof
   * het werkgebied ophoudt bij de stippen, en dat is niet zo.
   */
  landelijk: [
    { naam: 'B-Advice', waar: 'actief in ruim veertig gemeenten' },
    { naam: 'Afvalmeldpunt', waar: 'meldsysteem voor containers, landelijk' },
    { naam: 'PlayerPath', waar: 'platform voor voetbalscholen, landelijk' },
    { naam: 'Brillen bij u thuis', waar: 'opticien aan huis, midden en zuid Nederland' },
  ],
};

export const citaat = {
  bevestigd: false,
  tekst:
    'Michael denkt mee in plaats van alleen te bouwen. Hij heeft me een keer afgeraden iets te laten maken omdat ik het niet nodig had. Daar koop je uiteindelijk meer voor.',
  naam: 'Ricardo Beset',
  rol: null as string | null,
};

/**
 * Alleen de namen. Wie het kent herkent het, en wie het niet kent
 * heeft niks aan een uitleg van één zin. De eerste vijf gaf Michael
 * zelf op, de laatste drie horen daarbij; haal weg wat je niet wilt
 * claimen.
 */
export const techniek = [
  'Laravel',
  'Vue.js',
  'Inertia.js',
  'React',
  'Astro',
  'Tailwind CSS',
  'TypeScript',
  'MySQL',
];

/**
 * Cookiemelding.
 *
 * Staat bewust uit. Deze site plaatst op dit moment niets: geen
 * statistieken, geen advertentiepixels, en de lettertypen komen van de
 * site zelf. Toestemming vragen voor iets wat niet gebeurt is juridisch
 * niet nodig en zit bezoekers alleen in de weg.
 *
 * Zet 'melding' op true zodra je wel iets plaatst dat toestemming
 * vereist, bijvoorbeeld statistieken. De balk is af en werkt meteen.
 * Werk dan ook cookiebeleid.astro bij met welke cookies het zijn.
 */
export const cookieInstellingen = {
  melding: false,
};

/**
 * Het verslag van ZBN Zonwering (Zonweringsbedrijf Noordenweg vof) in
 * Ridderkerk, op /werk/zbn-ridderkerk/.
 *
 * Alles hieronder is na te lopen: de feiten komen uit PLAN.md van die
 * opdracht en uit de site zelf, en de Lighthouse-cijfers zijn op
 * 2 november 2026 gemeten op www.zbnridderkerk.nl. Het aantal aanvragen
 * na livegang is wat de klant zelf heeft doorgegeven.
 *
 * De contactpersoon staat er bewust niet met naam in: het bedrijf noemen
 * mag, een persoon noemen is iets om eerst te vragen.
 */
export const zbn = {
  site: 'https://www.zbnridderkerk.nl/',
  domein: 'www.zbnridderkerk.nl',
  soort: 'Website',
  plaats: 'Ridderkerk',
  kort:
    'Zonwering, rolluiken, garagedeuren en terrasoverkappingen uit Ridderkerk, met een eigen showroom. De nieuwe site moest het hele assortiment tonen en bezoekers naar een offerteaanvraag brengen.',

  resultaat: {
    cijfer: '4 aanvragen',
    periode: 'in de eerste anderhalve week',
    toelichting:
      'Doorgegeven door ZBN zelf, kort na livegang. Een klein getal met een grote betekenis voor een bedrijf dat het daarvoor van langsrijdend verkeer en mond-tot-mondreclame moest hebben.',
  },

  opdracht: [
    'ZBN verkoopt producten die mensen zelden kopen en nauwelijks kunnen vergelijken. Wie zoekt wil weten of iets leverbaar is, hoe het eruitziet en of er iemand komt inmeten. Dat moest de site in een paar tellen duidelijk maken, en daarna de stap naar een aanvraag zo klein mogelijk.',
    'De tweede opgave was de showroom. Die is het sterkste argument van het bedrijf, en juist het moeilijkst over te brengen op een scherm.',
  ],

  keuzes: [
    {
      titel: 'Zesentwintig producten, twee categorieen',
      tekst:
        'Buitenzonwering en binnenzonwering kregen elk een eigen pagina, met daaronder elk product apart. Zo is er voor elke zoekterm een pagina, in plaats van een lijst op de homepage waar niemand op uitkomt.',
    },
    {
      titel: 'Eigen foto\u2019s, geen stock en geen AI',
      tekst:
        'ZBN stuurde 134 eigen foto\u2019s. Daarvan zijn er 83 gebruikt, verdeeld over negentien producten, verkleind en met de EXIF- en GPS-gegevens eruit. De gegenereerde beelden die er eerst stonden zijn weg: bij zonwering wil je zien wat er echt hangt.',
    },
    {
      titel: 'De showroom als rondloop',
      tekst:
        'Eerst stond er een stockfoto. Die is vervangen door een echte rondgang: twaalf foto\u2019s vanaf een punt in de showroom, aan elkaar gezet tot een panorama dat helemaal rond loopt. Slepen met de muis, de pijltjes of het toetsenbord. Geen vervangende werkelijkheid, maar de ruimte zoals hij is.',
    },
    {
      titel: 'Een formulier waar foto\u2019s bij kunnen',
      tekst:
        'Wie zonwering wil, heeft een raam. Een foto daarvan zegt meer dan drie alinea\u2019s uitleg, dus het aanvraagformulier accepteert bijlagen tot tien megabyte. Verplicht zijn alleen naam, adres, plaats en telefoonnummer: alles wat nodig is om terug te bellen, en niets meer.',
    },
    {
      titel: 'Geen cookiemelding, want geen cookies',
      tekst:
        'De kaart laadt pas als je erop klikt, er zijn geen statistieken en de lettertypen komen van de site zelf. Dan is er niets om toestemming voor te vragen. Dat staat zo in de privacyverklaring, en bezoekers hebben er geen balk voor hun neus.',
    },
  ],

  techniek: {
    stack: ['Astro', 'Tailwind CSS', 'GitHub Pages'],
    waarom:
      'Astro levert statische HTML op: er staat geen database achter die om onderhoud of beveiligingsupdates vraagt. Dat houdt de site snel en de doorlopende kosten laag, en het werkt precies zo lang als het domein doorloopt.',
  },

  meting: {
    datum: '2 november 2026',
    scores: { performance: 97, toegankelijkheid: 100, praktijk: 100, seo: 100 },
    lcp: '2,4 s',
    cls: '0,000',
  },
};

/**
 * De verslagen van Kast van Klaas, Bei Couture en Teakhuis, op
 * /werk/kastvanklaas/, /werk/bei-couture/ en /werk/teakhuis/. Zelfde opzet
 * als het verslag van ZBN, gelezen door src/components/Verslag.astro.
 *
 * Herkomst van de cijfers (30 november 2026):
 * - Kast van Klaas: kasten, foto's en oude URL's geteld in de repo
 *   michaelbeset-ops/kastvanklaas (src/content/kasten, src/data/oude-urls.json,
 *   src/lib/redirects.mjs). Klikken uit Google Search Console, 31 oktober t/m
 *   27 november, met toestemming van Michael openbaar. PageSpeed Insights mobiel
 *   op de live homepage, 30 november.
 * - Bei Couture: pagina's en doorverwijzingen uit de repo
 *   (src/data/diensten.ts, astro.config.mjs). Indexering uit Search Console,
 *   30 november. PageSpeed Insights mobiel op de live homepage, 30 november.
 * - Teakhuis: producten en oude adressen uit de repo (LIVEGANG.md B1 en B4,
 *   src/data/oude-adressen.json). Lighthouse mobiel bij de oplevering.
 * Nooit met een schatting vullen.
 */
export const verslagen = {
  kastvanklaas: {
    pad: '/werk/kastvanklaas/',
    naam: 'Kast van Klaas',
    site: 'https://www.kastvanklaas.nl/',
    domein: 'www.kastvanklaas.nl',
    soort: 'Website',
    gebouwd: 'Astro en Tailwind',
    label: 'Website, in opdracht gebouwd',
    h1: 'Kast van Klaas: elke kast een eigen pagina',
    title: 'Kast van Klaas Leiden, site voor India-kasten',
    description:
      'De nieuwe site van Kast van Klaas in Leiden: 212 kasten met een eigen pagina, drie talen, 283 oude adressen doorgestuurd en 106 klikken uit Google in de eerste weken.',
    kort:
      'Oude kasten van teakhout uit India, persoonlijk uitgezocht door Klaas Hoekstra en verkocht vanuit de winkel op de Kaasmarkt in Leiden. De oude WordPress-winkel moest weg, zonder dat de kasten uit Google verdwenen.',
    beeldAlt: 'De homepage van www.kastvanklaas.nl met een oude India-kast in beeld.',
    onderschrift: 'Op de foto’s staan de kasten zelf, geen stockbeelden.',
    resultaat: {
      cijfer: '106 klikken uit Google',
      periode: 'in de eerste drie weken na de livegang',
      toelichting:
        'Gemeten in Search Console van 31 oktober tot en met 27 november; de nieuwe site staat sinds 7 november live. Ook op de kasten zelf, zoals servieskasten en vitrinekasten, en niet alleen op de naam van de winkel.',
    },
    opdracht: [
      'Kast van Klaas had een WordPress-site met een WooCommerce-winkel. Elke kast is uniek: is hij verkocht, dan komt er geen tweede. Daardoor stonden er honderden adressen in Google, van kasten, categorieen en tags, en juist die adressen brachten bezoekers binnen.',
      'De opdracht was een site die rustiger en sneller is, die Klaas zelf kan bijhouden, en waarbij niets van wat Google al kende verloren gaat.',
    ],
    keuzes: [
      {
        titel: 'Elk oud adres doet nog iets',
        tekst:
          'De oude winkel had 438 adressen. Wat als pagina terugkomt, staat op hetzelfde adres. De andere 283 sturen door naar de pagina die er het dichtst bij ligt. Een script controleert bij elke wijziging of geen enkel oud adres op een foutpagina uitkomt.',
      },
      {
        titel: 'Verkocht blijft online',
        tekst:
          'Van de 212 kasten zijn er 146 verkocht. Die pagina’s blijven staan, met een knop om Klaas te vragen of er iets vergelijkbaars binnenkomt. Wie op een oude zoekterm binnenkomt, vindt zo toch de weg naar de winkel.',
      },
      {
        titel: 'Klaas beheert zelf',
        tekst:
          'Een nieuwe kast zet Klaas er zelf op via een eenvoudig beheerscherm: foto’s, maten, prijs, en op verkocht zetten. Elke kast is een los bestand, dus er staat geen database achter die kan vastlopen.',
      },
      {
        titel: 'Drie talen',
        tekst:
          'Voor bezoekers van over de grens staat de site ook in het Duits en het Engels, met per taal een eigen adres. Zo laat Google de juiste versie aan de juiste zoeker zien.',
      },
      {
        titel: 'Reserveren in plaats van afrekenen',
        tekst:
          'Een kast van honderd jaar oud koop je niet blind. De winkelmand is vervangen door een knop om een kast te reserveren of een vraag te stellen, en daarna loopt het contact via Klaas zelf.',
      },
    ],
    techniek: {
      stack: ['Astro', 'Tailwind CSS', 'GitHub Pages', 'Sveltia CMS'],
      waarom:
        'Statische pagina’s, ook voor ruim duizend pagina’s in drie talen. Er draait geen server en geen database, dus geen updates en geen hacks. De bezoekersstatistiek werkt zonder cookies, dus er is geen cookiemelding nodig.',
    },
    meting: {
      tekst: 'Gemeten op 30 november 2026 op de live homepage, mobiel, met PageSpeed Insights van Google.',
      scores: [
        { label: 'Prestaties', waarde: 100 },
        { label: 'SEO', waarde: 100 },
      ],
      extra: 'Grootste element in beeld na 1,7 s.',
    },
    afsluiter: 'De kasten staan online. Kijk rond voordat je naar de Kaasmarkt gaat.',
  },

  'bei-couture': {
    pad: '/werk/bei-couture/',
    naam: 'Bei Couture',
    site: 'https://www.beicouture.nl/',
    domein: 'www.beicouture.nl',
    soort: 'Website',
    gebouwd: 'Astro en Tailwind',
    label: 'Website, in opdracht gebouwd',
    h1: 'Bei Couture: van gehackte site naar een schoon atelier',
    title: 'Bei Couture Rotterdam, site voor een bruidsatelier',
    description:
      'De nieuwe site van bruidsatelier Bei Couture in Rotterdam: de gehackte WordPress-site vervangen, zes dienstpagina’s, een afspraakvragenlijst via WhatsApp en alle pagina’s in Google.',
    kort:
      'Bruidsatelier aan de Hoogstraat in Rotterdam. Bei maakt bruidsjurken op maat, vermaakt trouwjurken en kleedt het hele gezelschap. De oude site was gehackt en moest helemaal opnieuw.',
    beeldAlt: 'De homepage van www.beicouture.nl met een bruidsjurk uit het atelier.',
    onderschrift: 'Met foto’s uit het atelier en van bruiden zelf.',
    resultaat: {
      cijfer: '13 van 13 pagina’s',
      periode: 'staan in Google, binnen een maand',
      toelichting:
        'Gecontroleerd in Search Console op 30 november. De spampagina’s die hackers op de oude site hadden gezet, geven nu een foutpagina, zodat Google ze vergeet.',
    },
    opdracht: [
      'De oude WordPress-site van Bei Couture was gehackt. Er stonden pagina’s op over casinospellen die niemand van het atelier had gemaakt, en de hosting was kapot.',
      'Daarom een nieuwe site, en meteen een betere: duidelijk wat Bei doet, voor wie, en hoe je een afspraak maakt. Zonder dat er weer iets is dat gehackt kan worden.',
    ],
    keuzes: [
      {
        titel: 'Een pagina per vraag',
        tekst:
          'Een bruid die haar jurk wil laten vermaken zoekt iets anders dan een moeder die een jurk zoekt. Er zijn zes dienstpagina’s, van bruidsjurk op maat tot bruidsmeisjes en bruidsjonkers, elk met de vragen die daarbij horen.',
      },
      {
        titel: 'Afspraak via WhatsApp',
        tekst:
          'Een paar vragen over de datum, de jurk en wat er moet gebeuren, en de site zet er een WhatsApp-bericht van klaar. Bei krijgt meteen de informatie die ze nodig heeft, en er wordt niets opgeslagen.',
      },
      {
        titel: 'Oude adressen netjes afgesloten',
        tekst:
          'De echte pagina’s van de oude site sturen door naar hun nieuwe plek. De spampagina’s niet: die geven bewust een foutpagina, want doorsturen zou ze juist in leven houden.',
      },
      {
        titel: 'Zelf teksten aanpassen',
        tekst:
          'Bei kan met een wachtwoord zelf teksten en foto’s wijzigen. Er draait geen WordPress meer en er zijn geen plugins die bijgewerkt moeten worden.',
      },
      {
        titel: 'Geen cookies',
        tekst: 'Geen trackers, geen advertentiescripts en geen cookiemelding. De site laadt alleen wat er op de pagina staat.',
      },
    ],
    techniek: {
      stack: ['Astro', 'Tailwind CSS', 'GitHub Pages'],
      waarom:
        'Statische HTML, zonder database en zonder WordPress of plugins. Juist na een hack is dat de grootste winst, want er is veel minder om in te breken.',
    },
    meting: {
      tekst: 'Gemeten op 30 november 2026 op de live homepage, mobiel, met PageSpeed Insights van Google.',
      scores: [
        { label: 'Prestaties', waarde: 100 },
        { label: 'SEO', waarde: 100 },
      ],
      extra: 'Grootste element in beeld na 0,9 s.',
    },
    afsluiter: 'Het atelier staat online. Kijk wat Bei maakt voordat je een afspraak plant.',
  },

  teakhuis: {
    pad: '/werk/teakhuis/',
    naam: 'Teakhuis',
    site: 'https://teakhuis.nl/',
    domein: 'teakhuis.nl',
    soort: 'Website met offertelijst',
    gebouwd: 'Astro en Tailwind',
    label: 'Website, in opdracht gebouwd',
    h1: 'Teakhuis: een meubelcatalogus waar je je eigen maat kiest',
    title: 'Teakhuis, site voor teakhouten meubels op maat',
    description:
      'De nieuwe site van Teakhuis: 400 teakhouten meubels met eigen maat en houtkleur, een offertelijst in plaats van een winkelmand, en alle 625 oude adressen bewaard of doorgestuurd.',
    kort:
      'Handgemaakte teakhouten meubels, gekozen uit de collectie of op maat getekend. Teakhuis verkoopt sinds het sluiten van de showrooms alleen nog online, en de oude webshop liet dat niet zien.',
    beeldAlt: 'De homepage van teakhuis.nl met een teakhouten meubel in beeld.',
    onderschrift: 'Productfoto’s op wit en sfeerfoto’s, elk op hun eigen manier getoond.',
    resultaat: {
      cijfer: '625 oude adressen',
      periode: 'allemaal bewaard of doorgestuurd',
      toelichting:
        'Voor de livegang is de oude site helemaal doorgelopen. 418 adressen bestaan op de nieuwe site precies zo, 206 sturen door naar de best passende pagina. Alleen een tijdelijke winkelmandlink kon vervallen.',
    },
    opdracht: [
      'De oude site noemde nog drie winkels en koopzondagen, terwijl de showrooms al jaren dicht zijn. Op productpagina’s stond een oud adres, de nieuwste blog was van 2017 en er waren geen bel- of WhatsApp-knoppen.',
      'De opdracht was een site met de rust en de sfeer van de meubels zelf, alle producten van de oude webshop op betere pagina’s, en een beheer waarmee Teakhuis zelf producten toevoegt en weghaalt.',
    ],
    keuzes: [
      {
        titel: 'Je eigen maat',
        tekst:
          'Op elke productpagina kies je een standaardmaat of vul je een eigen breedte, diepte en hoogte in, met de houtkleur erbij. De indicatieprijs rekent mee, en de laagste prijs is altijd de vanaf-prijs.',
      },
      {
        titel: 'Offertelijst in plaats van winkelmand',
        tekst:
          'Teakhouten meubels worden op bestelling gemaakt. Daarom zet je ze in een offertelijst met maat en kleur, en verstuur je die als aanvraag. Of je stuurt meteen een WhatsApp.',
      },
      {
        titel: 'Webshop op dezelfde adressen',
        tekst:
          'Categorieen en producten staan op dezelfde adressen als in de oude webshop. Wat Google al kende, blijft werken.',
      },
      {
        titel: 'Zelf beheren en ordenen',
        tekst:
          'Teakhuis zet producten er zelf op, verbergt ze of haalt ze weg, en sleept ze in de volgorde waarin ze op de site moeten staan.',
      },
      {
        titel: 'Geen cookies',
        tekst: 'Lettertypen en beelden komen van de site zelf, en er zijn geen trackers. Geen cookiemelding nodig.',
      },
    ],
    techniek: {
      stack: ['Astro', 'Tailwind CSS', 'GitHub Pages', 'Sveltia CMS'],
      waarom:
        'Ruim vierhonderd productpagina’s als statische HTML. Snel op een telefoon, geen server die onderhoud vraagt, en de productgegevens als losse bestanden die Teakhuis zelf beheert.',
    },
    meting: {
      tekst: 'Gemeten bij de oplevering in november 2026, mobiel, met Lighthouse, op de homepage.',
      scores: [
        { label: 'Prestaties', waarde: 91 },
        { label: 'Toegankelijkheid', waarde: 100 },
        { label: 'Best practices', waarde: 100 },
        { label: 'SEO', waarde: 100 },
      ],
      extra: 'Productpagina’s scoren 98 op prestaties.',
    },
    afsluiter: 'De collectie staat online. Kies een meubel en een maat, en vraag een offerte aan.',
  },
};
