import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const metadataFiles = [
  'store-listing/apple/de-DE/name.txt',
  'store-listing/apple/de-DE/subtitle.txt',
  'store-listing/apple/de-DE/description.txt',
  'store-listing/apple/de-DE/review-notes.txt',
  'store-listing/google-play/de-DE/title.txt',
  'store-listing/google-play/de-DE/short-description.txt',
  'store-listing/google-play/de-DE/full-description.txt',
  'store-listing/google-play/de-DE/release-notes-1.1.txt',
  'store-listing/google-play/en-US/title.txt',
  'store-listing/google-play/en-US/short-description.txt',
  'store-listing/google-play/en-US/full-description.txt',
  'store-listing/google-play/en-US/release-notes.txt'
];

describe('WortWelt prodavnički metapodaci', () => {
  it('ne sadrže naziv niti ponudu druge aplikacije', () => {
    const metadata = metadataFiles.map((file) => readFileSync(file, 'utf8')).join('\n');
    expect(metadata).not.toMatch(/Slovolov|srpsk|ćirilic|jednokratna kupovina/i);
  });

  it('jasno opisuju mesečnu pretplatu, probni period i privatnost', () => {
    const apple = readFileSync('store-listing/apple/de-DE/description.txt', 'utf8');
    const google = readFileSync('store-listing/google-play/de-DE/full-description.txt', 'utf8');
    for (const metadata of [apple, google]) {
      expect(metadata).toContain('7 Tage kostenlos');
      expect(metadata).toContain('3,99 €');
      expect(metadata).toMatch(/monatlich/i);
      expect(metadata).toMatch(/kündig/i);
      expect(metadata).toMatch(/keine Werbung/i);
    }
  });

  it('Google Play en-US lokalizacija je potpuna, tačna i u okviru listing limita', () => {
    const title = readFileSync('store-listing/google-play/en-US/title.txt', 'utf8').trim();
    const shortDescription = readFileSync('store-listing/google-play/en-US/short-description.txt', 'utf8').trim();
    const description = readFileSync('store-listing/google-play/en-US/full-description.txt', 'utf8');
    const releaseNotes = readFileSync('store-listing/google-play/en-US/release-notes.txt', 'utf8').trim();

    expect([...title].length).toBeLessThanOrEqual(30);
    expect([...shortDescription].length).toBeLessThanOrEqual(80);
    expect(description.length).toBeLessThanOrEqual(4000);
    expect(description).toMatch(/no tracking or microphone access is requested/i);
    expect(description).not.toMatch(/speaking exercise|speech recognition/i);
    expect(description).toContain('https://wortwelt.onrender.com/privacy');
    expect(description).toContain('https://wortwelt.onrender.com/support');
    expect(releaseNotes.length).toBeGreaterThan(10);
  });

  it('ima čitljiv iPhone snimak Premium ekrana za Apple pregled', () => {
    const screenshot = readFileSync('store-listing/wortwelt-iphone-premium-review.png');
    expect(screenshot.subarray(1, 4).toString('ascii')).toBe('PNG');
    expect(screenshot.readUInt32BE(16)).toBe(1242);
    expect(screenshot.readUInt32BE(20)).toBe(2688);
  });

  it('Apple opis i beleške za pregled navode obe pravne adrese i put do njih', () => {
    const description = readFileSync('store-listing/apple/de-DE/description.txt', 'utf8');
    const notes = readFileSync('store-listing/apple/de-DE/review-notes.txt', 'utf8');
    for (const url of ['https://wortwelt.onrender.com/privacy', 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/']) {
      expect(description).toContain(url);
      expect(notes).toContain(url);
    }
    expect(notes).toContain('Für Eltern');
    expect(notes).toContain('BEFORE');
    expect(notes).toContain('NEW iOS binary');
  });

  it('Apple predlog ključnih reči je unutar 100 UTF-8 bajtova i ne duplira ime/podnaslov', () => {
    const keywords = readFileSync('store-listing/apple/de-DE/keywords-proposal.txt', 'utf8').trim();
    const terms = keywords.split(',');
    const nameAndSubtitle = [
      readFileSync('store-listing/apple/de-DE/name.txt', 'utf8'),
      readFileSync('store-listing/apple/de-DE/subtitle.txt', 'utf8')
    ].join(' ').toLocaleLowerCase('de-DE').match(/[\p{L}\p{N}]+/gu) ?? [];

    expect(Buffer.byteLength(keywords, 'utf8')).toBeLessThanOrEqual(100);
    expect(new Set(terms).size).toBe(terms.length);
    expect(terms.every((term) => term.length > 2)).toBe(true);
    expect(terms.some((term) => nameAndSubtitle.includes(term.toLocaleLowerCase('de-DE')))).toBe(false);
  });

  it('iOS bundle eksplicitno oglašava nemački jezik aplikacije', () => {
    const plist = readFileSync('ios/App/App/Info.plist', 'utf8');
    expect(plist).toMatch(/<key>CFBundleDevelopmentRegion<\/key>\s*<string>de<\/string>/);
    expect(plist).toMatch(/<key>CFBundleLocalizations<\/key>\s*<array>\s*<string>de<\/string>\s*<\/array>/);
  });
});
