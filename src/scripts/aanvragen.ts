/**
 * Telt per pagina hoe vaak iemand contact opneemt: formulier verstuurd, of
 * een klik op WhatsApp, telefoon of mail. Geen cookies, geen opslag in de
 * browser, en niets over wie het was. De teller staat op eigen hosting
 * (aanvragen.php, in de monitor-repo onder afdeling/ontvanger).
 */
const TELLER = 'https://formulier.sitefront.nl/aanvragen.php';
const HOSTS = ['sitefront.nl', 'www.sitefront.nl'];

const HERKOMST: [RegExp, string][] = [
  [/chatgpt|openai/, 'chatgpt'],
  [/perplexity/, 'perplexity'],
  [/gemini\.google/, 'gemini'],
  [/copilot/, 'copilot'],
  [/claude\.ai/, 'claude'],
  [/(^|\.)google\./, 'google'],
  [/(^|\.)bing\./, 'bing'],
  [/instagram|facebook|linkedin|lnkd|tiktok/, 'social'],
];

function herkomst(): { bron: string; vorige: string } {
  let host = '';
  let vorige = '';
  try {
    const r = new URL(document.referrer);
    if (r.host === location.host) vorige = r.pathname;
    else host = r.hostname;
  } catch {
    /* geen verwijzer */
  }
  const utm = new URLSearchParams(location.search).get('utm_source')?.toLowerCase() ?? '';
  for (const [patroon, naam] of HERKOMST) if (patroon.test(utm) || patroon.test(host)) return { bron: naam, vorige };
  return { bron: vorige ? 'intern' : host || utm ? 'anders' : 'direct', vorige };
}

if (HOSTS.includes(location.hostname) && !navigator.webdriver) {
  const geteld = new Set<string>();
  const { bron, vorige } = herkomst();

  const meld = (soort: string) => {
    // Twee keer op dezelfde knop is één keer contact.
    if (geteld.has(soort)) return;
    geteld.add(soort);
    fetch(TELLER, {
      method: 'POST',
      keepalive: true,
      credentials: 'omit',
      body: JSON.stringify({ soort, pagina: location.pathname, vorige, bron }),
    }).catch(() => {});
  };

  document.addEventListener('click', (e) => {
    const href = (e.target as Element | null)?.closest?.('a[href]')?.getAttribute('href') ?? '';
    if (href.startsWith('tel:')) meld('bellen');
    else if (href.startsWith('mailto:')) meld('mail');
    else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) meld('whatsapp');
  });
  document.addEventListener('sf:aanvraag', () => meld('formulier'));
}
