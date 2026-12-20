import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('WortWelt organische Suchmetapodaci', () => {
  const html = readFileSync('index.html', 'utf8');

  it('javni GitHub README vodi nemačke roditelje ka zvaničnom sajtu i prodavnicama', () => {
    const readme = readFileSync('README.md', 'utf8');
    expect(readme).toContain('Deutsch lernen für Kinder');
    expect(readme).toContain('https://wortwelt.onrender.com/deutsch-lernen/');
    expect(readme).toContain('https://play.google.com/store/apps/details?id=de.wortwelt.app');
    expect(readme).toContain('https://apps.apple.com/de/app/wortwelt/id6799439071');
    expect(readme).toContain('https://wortwelt.onrender.com/privacy');
    expect(readme).not.toMatch(/enthält eine Sprechübung|Mikrofonübung ist enthalten/i);
    expect(readme).toMatch(/keine\s+Mikrofonübung/);
  });

  it('sadrži Play naziv i kratki opis koji objašnjavaju nemačku dečju aplikaciju u limitima prodavnice', () => {
    const draft = readFileSync('docs/codex/STORE_LISTING_DRAFT.md', 'utf8').replace(/\r\n/g, '\n');
    const title = draft.match(/\*\*App-Titel-Kandidat \(Google Play, 30 Zeichen max\.\)\*\*\n\n([^\n]+)/)?.[1] ?? '';
    const shortDescription = draft.match(/\*\*Kurzer Play-Beschreibungstext \(80 Zeichen max\.\)\*\*\n\n([^\n]+)/)?.[1] ?? '';

    expect(title).toBe('WortWelt: Deutsch für Kinder');
    expect([...title].length).toBeLessThanOrEqual(30);
    expect(shortDescription).toMatch(/Deutsch lernen für Kinder/i);
    expect([...shortDescription].length).toBeLessThanOrEqual(80);
  });

  it('koristi nemački jezik i opis namenjen nemačkim roditeljima', () => {
    expect(html).toMatch(/<html lang="de">/);
    expect(html).toContain('<title>Deutsch lernen für Kinder: Buchstaben &amp; Geschichten | WortWelt</title>');
    expect(html).toContain('<meta name="robots" content="index,follow" />');
    const description = html.match(/<meta name="description" content="([^"]+)"/i)?.[1] ?? '';
    expect(description.length).toBeGreaterThan(100);
    expect(description).toMatch(/Buchstaben/i);
    expect(description).toMatch(/Geschichten/i);
    expect(description).not.toMatch(/[čćšžđ]/i);
  });

  it('postavlja canonical i Open Graph podatke za deljenje', () => {
    expect(html).toContain('<link rel="canonical" href="https://wortwelt.onrender.com/" />');
    expect(html).toContain('property="og:title"');
    expect(html).toContain('property="og:description"');
    expect(html).toContain('<meta property="og:locale" content="de_DE" />');
    expect(html).toContain('<meta property="og:site_name" content="WortWelt" />');
    expect(html).toContain('<meta property="og:image" content="https://wortwelt.onrender.com/images/wortwelt-fox-hero.png" />');
    expect(html).toContain('<meta property="og:image:alt" content="Der WortWelt-Fuchs lädt Familien zum spielerischen Deutschlernen ein." />');
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image" />');
  });

  it('objavljuje robots.txt i sitemap za javni PWA domen', () => {
    const robots = readFileSync('static/robots.txt', 'utf8');
    const sitemap = readFileSync('static/sitemap.xml', 'utf8');
    expect(robots).toContain('Sitemap: https://wortwelt.onrender.com/sitemap.xml');
    expect(sitemap).toContain('<loc>https://wortwelt.onrender.com/</loc>');
  });

  it('daje pretraživačima proverljive structured data za aplikaciju', () => {
    expect(html).toContain('application/ld+json');
    const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    expect(jsonLd).toBeTruthy();
    const structuredData = JSON.parse(jsonLd!);
    expect(structuredData['@type']).toBe('MobileApplication');
    expect(structuredData.operatingSystem).toBe('Android, iOS, Web');
    expect(structuredData).toMatchObject({
      name: 'WortWelt',
      inLanguage: 'de-DE',
      url: 'https://wortwelt.onrender.com/',
      sameAs: expect.arrayContaining([
        'https://play.google.com/store/apps/details?id=de.wortwelt.app',
        'https://apps.apple.com/de/app/wortwelt/id6799439071'
      ]),
      featureList: expect.arrayContaining([
        '30 deutsche Buchstaben: A bis Z, Ä, Ö, Ü und ß',
        'Zählen bis 100',
        'Lesegeschichten für Kinder'
      ])
    });
    expect(structuredData.offers).toMatchObject({ '@type': 'Offer', price: 0, priceCurrency: 'EUR' });
    expect(JSON.stringify(structuredData)).not.toContain('3.99');
  });

  it('nudi zasebnu javnu roditeljsku stranicu i objavljuje je u sitemap-u', () => {
    const landing = readFileSync('static/deutsch-lernen/index.html', 'utf8');
    const sitemap = readFileSync('static/sitemap.xml', 'utf8');
    expect(landing).toContain('<html lang="de">');
    expect(landing).toContain('<h1 id="page-title">Deutsch spielerisch lernen mit WortWelt</h1>');
    expect(landing).toContain('property="og:image"');
    expect(landing).toContain('name="twitter:card" content="summary_large_image"');
    expect(landing).toContain('href="/"');
    expect(landing).toContain('href="/privacy"');
    expect(landing).toContain('href="https://play.google.com/store/apps/details?id=de.wortwelt.app"');
    expect(landing).toContain('href="https://apps.apple.com/de/app/wortwelt/id6799439071"');
    expect(landing).toContain('WortWelt im App Store laden');
    expect(landing).toContain('name="robots" content="index,follow"');
    expect(landing).toContain('href="/deutsch-im-alltag/"');
    expect(sitemap).toContain('<loc>https://wortwelt.onrender.com/deutsch-lernen/</loc>');
  });

  it('jasno prikazuje besplatne priče i nemačke uslove za Premium pre store CTA-a', () => {
    const landing = readFileSync('static/deutsch-lernen/index.html', 'utf8');

    expect(landing).toContain('id="premium-disclosure"');
    expect(landing).toContain('Die ersten drei Geschichten und Märchen sind kostenlos.');
    expect(landing).toContain('In Deutschland kostet WortWelt Premium 3,99&nbsp;€ pro Monat.');
    expect(landing).toContain('7-tägiges Probeangebot');
    expect(landing).toContain('Preis, Probezeit und Verlängerung werden vor dem Kauf im jeweiligen Store angezeigt.');
    expect(landing).toContain('Abrechnung und Kündigung laufen über Apple App Store oder Google Play.');
    expect(landing.indexOf('id="premium-disclosure"')).toBeLessThan(
      landing.indexOf('href="https://play.google.com/store/apps/details?id=de.wortwelt.app"')
    );
  });

  it('omogućava roditelju da podeli landing stranicu bez analitike ili naloga', () => {
    const landing = readFileSync('static/deutsch-lernen/index.html', 'utf8');

    expect(landing).toContain('data-share-wortwelt');
    expect(landing).toContain('aria-live="polite"');
    expect(landing).toContain('navigator.share');
    expect(landing).toContain('navigator.clipboard.writeText');
    expect(landing).toContain('https://wortwelt.onrender.com/deutsch-lernen/');
    expect(landing).not.toContain('google-analytics.com');
    expect(landing).not.toContain('facebook.com/tr');
  });

  it('omogućava deljenje svakog roditeljskog vodiča bez analitike ili naloga', () => {
    const guides = [
      'static/deutsches-alphabet/index.html',
      'static/erste-deutsche-woerter/index.html',
      'static/buchstaben-schreiben/index.html',
      'static/deutsche-geschichten/index.html',
      'static/buchstaben-karten/index.html',
      'static/deutsch-im-alltag/index.html'
    ];
    const shareScript = readFileSync('static/share.js', 'utf8');

    for (const path of guides) {
      const guide = readFileSync(path, 'utf8');
      expect(guide, `${path} mora da ima dugme za deljenje`).toContain('data-share-guide');
      expect(guide, `${path} mora da ima pristupačan status deljenja`).toContain('data-share-guide-status');
      expect(guide, `${path} mora da učita zajednički share kod`).toContain('<script src="/share.js" defer></script>');
    }

    expect(shareScript).toContain('navigator.share');
    expect(shareScript).toContain('navigator.clipboard.writeText');
    expect(shareScript).not.toContain('google-analytics.com');
    expect(shareScript).not.toContain('facebook.com/tr');
  });

  it('nudi koristan vodič za nemačku abecedu sa canonical linkom i aktivnošću', () => {
    const guide = readFileSync('static/deutsches-alphabet/index.html', 'utf8');
    const sitemap = readFileSync('static/sitemap.xml', 'utf8');
    expect(guide).toContain('<html lang="de">');
    expect(guide).toContain('<h1>Das deutsche Alphabet für Kinder</h1>');
    expect(guide).toContain('Ä, Ö, Ü und ß');
    expect(guide).toContain('Probiert diese 5-Minuten-Übung');
    expect(guide).toContain('rel="canonical"');
    expect(guide).toContain('href="/deutsch-lernen/"');
    expect(sitemap).toContain('<loc>https://wortwelt.onrender.com/deutsches-alphabet/</loc>');
  });

  it('nudi roditeljima jasan nastavak iz besplatnog vodiča ka obe prodavnice', () => {
    const guide = readFileSync('static/deutsches-alphabet/index.html', 'utf8');
    expect(guide).toContain('class="app-cta"');
    expect(guide).toContain('WortWelt nach der Übung entdecken');
    expect(guide).toContain('WortWelt bei Google Play laden');
    expect(guide).toContain('WortWelt im App Store laden');
    expect(guide).toContain('href="https://play.google.com/store/apps/details?id=de.wortwelt.app"');
    expect(guide).toContain('href="https://apps.apple.com/de/app/wortwelt/id6799439071"');
    expect(guide).toContain('ohne Konto, Werbung oder Mikrofon');
  });

  it('prikazuje dostupnu, pristupačnu ilustraciju sa posebnim nemačkim slovima', () => {
    const guide = readFileSync('static/deutsches-alphabet/index.html', 'utf8');
    const illustrationPath = 'static/images/wortwelt-special-letters-social-portrait.png';
    expect(guide).toContain('<figure class="alphabet-illustration">');
    expect(guide).toContain('src="/images/wortwelt-special-letters-social-portrait.png"');
    expect(guide).toContain('alt="Der orangefarbene WortWelt-Fuchs mit violetter Brille entdeckt gemeinsam mit einer Familie Ä, Ö, Ü und ß."');
    expect(guide).toContain('width="1122" height="1402"');
    expect(guide).toContain('<figcaption>Ä, Ö, Ü und ß: gemeinsam entdecken, ganz ohne Zeitdruck.</figcaption>');
    expect(existsSync(illustrationPath)).toBe(true);
  });

  it('nudi praktičan vodič za prve nemačke reči bez obećanja o ishodu učenja', () => {
    const guide = readFileSync('static/erste-deutsche-woerter/index.html', 'utf8');
    const alphabet = readFileSync('static/deutsches-alphabet/index.html', 'utf8');
    const sitemap = readFileSync('static/sitemap.xml', 'utf8');
    expect(guide).toContain('<html lang="de">');
    expect(guide).toContain('<h1>Die ersten deutschen Wörter spielerisch lernen</h1>');
    expect(guide).toContain('Hallo');
    expect(guide).toContain('Wasser');
    expect(guide).toContain('name="robots" content="index,follow"');
    expect(guide).toContain('href="/deutsch-lernen/"');
    expect(alphabet).toContain('href="/erste-deutsche-woerter/"');
    expect(sitemap).toContain('<loc>https://wortwelt.onrender.com/erste-deutsche-woerter/</loc>');
  });

  it('nudi roditeljski vodič za vežbanje pisanja slova i povezuje sadržaj', () => {
    const guide = readFileSync('static/buchstaben-schreiben/index.html', 'utf8');
    const alphabet = readFileSync('static/deutsches-alphabet/index.html', 'utf8');
    const words = readFileSync('static/erste-deutsche-woerter/index.html', 'utf8');
    const sitemap = readFileSync('static/sitemap.xml', 'utf8');
    expect(guide).toContain('<html lang="de">');
    expect(guide).toContain('<h1>Buchstaben schreiben üben: spielerisch und ohne Druck</h1>');
    expect(guide).toContain('in die Luft');
    expect(guide).toContain('name="robots" content="index,follow"');
    expect(alphabet).toContain('href="/buchstaben-schreiben/"');
    expect(words).toContain('href="/buchstaben-schreiben/"');
    expect(sitemap).toContain('<loc>https://wortwelt.onrender.com/buchstaben-schreiben/</loc>');
  });

  it('nudi lokalni, štampivi radni list za svih 30 nemačkih slova bez naloga i trackinga', () => {
    const guide = readFileSync('static/buchstaben-schreiben/index.html', 'utf8');

    expect(guide).toContain('id="letter-worksheet"');
    expect(guide).toContain('Buchstaben-Arbeitsblatt zum Ausdrucken');
    expect(guide.match(/<option value="[^"]+">/g)).toHaveLength(30);
    for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜß') expect(guide).toContain(`value="${letter}"`);
    expect(guide).toContain('window.print()');
    expect(guide).toContain('Ohne Anmeldung und ohne gespeicherte Eingaben');
    expect(guide).not.toContain('google-analytics.com');
    expect(guide).not.toContain('facebook.com/tr');
  });

  it('nudi vodič za zajedničko čitanje nemačkih priča i povezuje vodiče', () => {
    const guide = readFileSync('static/deutsche-geschichten/index.html', 'utf8');
    const writing = readFileSync('static/buchstaben-schreiben/index.html', 'utf8');
    const words = readFileSync('static/erste-deutsche-woerter/index.html', 'utf8');
    const sitemap = readFileSync('static/sitemap.xml', 'utf8');
    expect(guide).toContain('<html lang="de">');
    expect(guide).toContain('<h1>Deutsche Geschichten gemeinsam lesen</h1>');
    expect(guide).toContain('offene Fragen');
    expect(guide).toContain('ohne Prüfungsgefühl');
    expect(guide).toContain('name="robots" content="index,follow"');
    expect(writing).toContain('href="/deutsche-geschichten/"');
    expect(words).toContain('href="/deutsche-geschichten/"');
    expect(sitemap).toContain('<loc>https://wortwelt.onrender.com/deutsche-geschichten/</loc>');
  });

  it('povezuje vodič za nemačke priče sa javnim WortWelt Short-om', () => {
    const guide = readFileSync('static/deutsche-geschichten/index.html', 'utf8');
    expect(guide).toContain('Eine kleine Geschichte auf Deutsch');
    expect(guide).toContain('href="https://youtube.com/shorts/8EOBAj2p7so"');
    expect(guide).toContain('rel="noopener noreferrer"');
    expect(guide).toContain('Für Eltern');
  });

  it('nudi oba store ulaza iz svakog besplatnog roditeljskog vodiča', () => {
    const guides = [
      'static/deutsches-alphabet/index.html',
      'static/erste-deutsche-woerter/index.html',
      'static/buchstaben-schreiben/index.html',
      'static/deutsche-geschichten/index.html'
    ];

    for (const path of guides) {
      const guide = readFileSync(path, 'utf8');
      expect(guide, `${path} mora da vodi do Google Play-a`).toContain(
        'href="https://play.google.com/store/apps/details?id=de.wortwelt.app"'
      );
      expect(guide, `${path} mora da vodi do App Store-a`).toContain(
        'href="https://apps.apple.com/de/app/wortwelt/id6799439071"'
      );
    }
  });

  it('nudi besplatne štampive kartice za svih 30 nemačkih slova', () => {
    const cards = readFileSync('static/buchstaben-karten/index.html', 'utf8');
    const sitemap = readFileSync('static/sitemap.xml', 'utf8');
    expect(cards).toContain('<html lang="de">');
    expect(cards).toContain('<h1>30 Buchstabenkarten zum Ausdrucken</h1>');
    expect(cards).toContain('window.print()');
    expect(cards.match(/class="letter-card"/g)).toHaveLength(30);
    for (const letter of ['Ä', 'Ö', 'Ü', 'ß']) expect(cards).toContain(letter);
    expect(cards).toContain('name="robots" content="index,follow"');
    expect(cards).toContain('property="og:title"');
    expect(cards).toContain('property="og:image" content="https://wortwelt.onrender.com/images/wortwelt-fox-alphabet.png"');
    expect(cards).toContain('name="twitter:card" content="summary_large_image"');
    expect(cards).toContain('"@type": "LearningResource"');
    expect(cards).toContain('"isAccessibleForFree": true');
    expect(cards).toContain('href="https://play.google.com/store/apps/details?id=de.wortwelt.app"');
    expect(cards).toContain('href="https://apps.apple.com/de/app/wortwelt/id6799439071"');
    expect(sitemap).toContain('<loc>https://wortwelt.onrender.com/buchstaben-karten/</loc>');
  });

  it('nudi roditeljima besplatan sedmodnevni plan za kratko vežbanje nemačkog', () => {
    const guide = readFileSync('static/deutsch-im-alltag/index.html', 'utf8');
    const sitemap = readFileSync('static/sitemap.xml', 'utf8');
    expect(guide).toContain('<html lang="de">');
    expect(guide).toContain('<h1>7 Tage Deutsch im Alltag: kurze Spiele für zu Hause</h1>');
    expect(guide.match(/class="day-card"/g)).toHaveLength(7);
    expect(guide).toContain('window.print()');
    expect(guide).toContain('property="og:title"');
    expect(guide).toContain('name="robots" content="index,follow"');
    expect(guide).toContain('href="/deutsches-alphabet/"');
    expect(guide).toContain('href="/erste-deutsche-woerter/"');
    expect(guide).toContain('href="/buchstaben-schreiben/"');
    expect(guide).toContain('href="/deutsche-geschichten/"');
    expect(guide).toContain('href="https://play.google.com/store/apps/details?id=de.wortwelt.app"');
    expect(guide).toContain('href="https://apps.apple.com/de/app/wortwelt/id6799439071"');
    expect(sitemap).toContain('<loc>https://wortwelt.onrender.com/deutsch-im-alltag/</loc>');
  });

  it('svi roditeljski vodiči imaju potpun preview za deljenje', () => {
    const guides = [
      'static/deutsches-alphabet/index.html',
      'static/erste-deutsche-woerter/index.html',
      'static/buchstaben-schreiben/index.html',
      'static/deutsche-geschichten/index.html',
      'static/buchstaben-karten/index.html',
      'static/deutsch-im-alltag/index.html'
    ];

    for (const path of guides) {
      const guide = readFileSync(path, 'utf8');
      expect(guide, `${path} mora da ima Open Graph naslov`).toContain('property="og:title"');
      expect(guide, `${path} mora da ima Open Graph opis`).toContain('property="og:description"');
      expect(guide, `${path} mora da ima kanonski Open Graph URL`).toContain('property="og:url"');
      expect(guide, `${path} mora da ima preview sliku`).toContain('property="og:image"');
      expect(guide, `${path} mora da koristi veliki preview format`).toContain('name="twitter:card" content="summary_large_image"');
    }
  });

  it('čuva nov roditeljski post i proverljivu 4:5 WortWelt ilustraciju', () => {
    const calendar = readFileSync('docs/codex/ORGANIC_CONTENT_CALENDAR.md', 'utf8');
    const imagePath = 'static/images/wortwelt-family-reading-social-portrait.png';

    expect(calendar).toContain('Ein ruhiger Start ins Deutschlernen zuhause');
    expect(calendar).toContain('Kostenlose Ideen für Familien und die WortWelt-App: https://wortwelt.onrender.com/deutsch-lernen/');
    expect(calendar).toContain(imagePath);
    expect(calendar).toContain('offiziellen Elternkanal');
    expect(existsSync(imagePath)).toBe(true);
    expect(readFileSync(imagePath).subarray(0, 8)).toEqual(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  });

  it('povezuje novu lisicu sa roditeljskom landing stranicom i share preview-om', () => {
    const landing = readFileSync('static/deutsch-lernen/index.html', 'utf8');

    expect(landing).toContain('property="og:image" content="https://wortwelt.onrender.com/images/wortwelt-family-reading-social-portrait.png"');
    expect(landing).toContain('<figure class="hero-art">');
    expect(landing).toContain('src="/images/wortwelt-family-reading-social-portrait.png"');
    expect(landing).toContain('width="1122" height="1402"');
    expect(landing).toContain('alt="Der orangefarbene WortWelt-Fuchs mit violetter Brille liest ein Bilderbuch an einem warm beleuchteten Tisch; daneben liegen bunte Karten."');
  });

  it('povezuje zvaničnu Facebook stranicu sa aplikacijom u structured data', () => {
    const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];

    expect(jsonLd).toBeTruthy();
    const structuredData = JSON.parse(jsonLd!);

    expect(structuredData.sameAs).toContain(
      'https://www.facebook.com/profile.php?id=61597980440477'
    );
    expect(structuredData.sameAs).toContain(
      'https://play.google.com/store/apps/details?id=de.wortwelt.app'
    );
    expect(structuredData.sameAs).toContain(
      'https://apps.apple.com/de/app/wortwelt/id6799439071'
    );
  });

  it('nudi roditeljima vidljiv link ka zvaničnoj Facebook stranici', () => {
    const landing = readFileSync('static/deutsch-lernen/index.html', 'utf8');
    const footer = landing.match(/<footer>([\s\S]*?)<\/footer>/)?.[1];

    expect(footer).toBeTruthy();
    expect(footer).toMatch(/<a href="https:\/\/www\.facebook\.com\/profile\.php\?id=61597980440477"[^>]*>WortWelt auf Facebook<\/a>/);
    expect(footer).toContain('rel="noopener noreferrer"');
  });

  it('nudi roditeljima vidljiv link ka zvaničnom WortWelt YouTube kanalu', () => {
    const landing = readFileSync('static/deutsch-lernen/index.html', 'utf8');
    const footer = landing.match(/<footer>([\s\S]*?)<\/footer>/)?.[1];

    expect(footer).toBeTruthy();
    expect(footer).toMatch(/<a href="https:\/\/www\.youtube\.com\/@WortWeltFamilienDeutsch"[^>]*>WortWelt auf YouTube ansehen<\/a>/);
    expect(footer).toContain('rel="noopener noreferrer"');
  });
});
