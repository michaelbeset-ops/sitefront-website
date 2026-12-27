/**
 * De artikelen op /blog/. Nieuwste bovenaan.
 *
 * Regels: het antwoord staat in de eerste alinea, geen bedragen, en over
 * eigen werk alleen wat ook op /werk/ staat. In tekst mag een link als
 * [ankertekst](/pad/).
 */
export type Blok =
  | { soort: 'h2'; tekst: string }
  | { soort: 'p'; tekst: string }
  | { soort: 'lijst'; punten: string[] };

export type Artikel = {
  slug: string;
  /** Title in Google, zonder "| Sitefront". */
  metaTitel: string;
  omschrijving: string;
  kop: string;
  intro: string;
  datum: string;
  bijgewerkt?: string;
  blokken: Blok[];
  /** Waar de lezer na het artikel naartoe kan. */
  dienst: { label: string; href: string };
};

export const artikelen: Artikel[] = [
  {
    slug: 'software-op-maat-of-standaardpakket',
    metaTitel: 'Software op maat of een standaardpakket?',
    omschrijving:
      'Software op maat of een standaardpakket kiezen? Lees wanneer een pakket genoeg is, wanneer maatwerk loont en welke vragen je jezelf eerst stelt.',
    kop: 'Software op maat of een standaardpakket?',
    intro:
      'Kies een standaardpakket als je werk lijkt op dat van andere bedrijven. Kies software op maat als je elke dag om het pakket heen werkt, of als het pakket dat je zoekt niet bestaat. Vaak zit de beste oplossing ertussenin en is een koppeling genoeg.',
    datum: '2026-12-27',
    blokken: [
      { soort: 'h2', tekst: 'Wanneer een standaardpakket genoeg is' },
      {
        soort: 'p',
        tekst:
          'Boekhouden, mailen, uren schrijven. Dat werkt bij de meeste bedrijven ongeveer hetzelfde, en daar bestaan goede pakketten voor. Je kunt snel beginnen, de maker houdt het bij en je deelt de kosten met alle andere gebruikers. Zoiets opnieuw laten bouwen is zonde van je geld.',
      },
      {
        soort: 'p',
        tekst:
          'Past een pakket voor het grootste deel, kijk dan eerst of je je werkwijze een beetje kunt aanpassen. Dat is meestal goedkoper dan het pakket aanpassen aan jou.',
      },
      { soort: 'h2', tekst: 'Waaraan je merkt dat een pakket niet meer past' },
      {
        soort: 'p',
        tekst: 'Niemand besluit op een maandagochtend dat hij maatwerk nodig heeft. Het sluipt erin, en je herkent het hieraan.',
      },
      {
        soort: 'lijst',
        punten: [
          'Je typt dezelfde gegevens over van het ene systeem in het andere.',
          'Naast het pakket draait een Excel-bestand waar eigenlijk alles in staat.',
          'Er is één collega die weet hoe het werkt, en die mag niet ziek worden.',
          'Je betaalt voor tien functies en gebruikt er twee.',
          'Klanten bellen voor iets wat ze zelf hadden kunnen opzoeken.',
        ],
      },
      {
        soort: 'p',
        tekst:
          'Herken je er één, dan is dat nog geen reden om iets te laten bouwen. Herken je er drie, reken dan eens uit hoeveel uur per week erin gaat zitten.',
      },
      { soort: 'h2', tekst: 'De tussenweg is een koppeling' },
      {
        soort: 'p',
        tekst:
          'Soms zijn je pakketten prima en is alleen de ruimte ertussen het probleem. De bestelling uit de webshop moet in de boekhouding, en nu doe jij dat met de hand. Dan hoeft er geen nieuw systeem te komen. Een koppeling haalt precies dat stukje overtypen weg. De meeste pakketten hebben daar een aansluiting voor, een API. Heeft een pakket die niet, dan kan het soms nog via import en export.',
      },
      { soort: 'h2', tekst: 'Wanneer maatwerk loont' },
      {
        soort: 'p',
        tekst:
          'Maatwerk is op zijn plek als jouw manier van werken juist is waarom klanten voor je kiezen, of als er voor jouw vak niets passends is.',
      },
      {
        soort: 'p',
        tekst:
          'Een voorbeeld uit mijn eigen werk is [PlayerPath](/werk/playerpath/), software voor keeper- en voetbalscholen. De pakketten die er waren, zijn gemaakt voor clubs met vrijwilligers en niet voor een school die ervan moet leven. Zo’n school draait dan op WhatsApp-groepen, een Excel-lijst en losse Tikkies. In PlayerPath zitten inschrijven, trainingen, betalen en de voortgang van een speler bij elkaar.',
      },
      {
        soort: 'p',
        tekst:
          'Een ander voorbeeld is [Afvalmeldpunt](/werk/afvalmeldpunt/), een meldsysteem voor ondergrondse afvalcontainers. Een bewoner scant de QR-code op de container en meldt in de browser wat er mis is. De beheerder ziet de meldingen per container. Dat is één taak, en juist daarom is het simpel te gebruiken.',
      },
      { soort: 'h2', tekst: 'De nadelen van maatwerk' },
      {
        soort: 'p',
        tekst:
          'Je betaalt aan het begin meer dan voor een abonnement. Het duurt langer voordat je begint. En iemand moet het bijhouden, met updates en back-ups. Vraag dus altijd vooraf wie dat doet en wat er gebeurt als je met een ander verder wilt.',
      },
      {
        soort: 'p',
        tekst:
          'Let ook op van wie het is. Staan de broncode, de database en het domein op jouw naam, dan kan een andere ontwikkelaar ermee verder. Staat alles bij de bouwer, dan heb je alsnog een pakket waar je aan vastzit, maar dan met één gebruiker.',
      },
      { soort: 'h2', tekst: 'Vier vragen om het voor jezelf uit te zoeken' },
      {
        soort: 'lijst',
        punten: [
          'Welke handeling kost elke week de meeste tijd, en wie doet hem?',
          'Bestaat er een pakket dat precies dat oplost? Probeer het een maand.',
          'Zit het probleem in een pakket, of tussen twee pakketten?',
          'Wat is het kleinste stuk dat al helpt?',
        ],
      },
      {
        soort: 'p',
        tekst:
          'Die laatste is de belangrijkste. Je hoeft niet alles in één keer te laten bouwen. Begin met het deel dat het meeste schuurt en zet dat live. Werkt het, dan bouw je verder. Zo betaal je niet voor iets waarvan nog moet blijken of je het nodig hebt.',
      },
    ],
    dienst: { label: 'Bekijk wat er kan met software op maat', href: '/software-op-maat/' },
  },
];

export const datumNL = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' });
