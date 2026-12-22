import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { germanLetters } from './domain/germanLetters';
import { COUNTING_LESSONS, READING_STORIES } from './domain/wortweltMvp';
import { germanAudioUrl } from './services/wortweltAudio';

const root = resolve(import.meta.dirname, '..');
const read = (path: string) => readFileSync(resolve(root, path), 'utf8');

describe('WortWelt PWA i native osnova', () => {
  it('gradi samo nove WortWelt statičke resurse bez blokiranja prvog otvaranja zvučnim paketom', () => {
    const vite = read('vite.config.ts');
    expect(vite).toContain("publicDir: 'static'");
    expect(vite).toContain("display: 'standalone'");
    expect(vite).toContain("lang: 'de'");
    expect(vite).not.toContain("globPatterns: ['**/*.{js,css,html,svg,json,woff2,mp3}']");
    expect(vite).toContain("urlPattern: /\\/audio\\/de\\/.*\\.mp3$/");
    expect(vite).toContain("handler: 'CacheFirst'");
    expect(vite).toContain('wortwelt-icon-192.png');
    expect(vite).toContain('wortwelt-icon-512.png');
  });

  it('ne zamenjuje sitemap i robots.txt PWA početnom stranicom', () => {
    const vite = read('vite.config.ts');
    expect(vite).toContain('navigateFallbackDenylist');
    expect(vite).toContain('/^\\/(?:sitemap\\.xml|robots\\.txt|[a-z0-9-]{8,128}\\.txt)$/i');
  });

  it('ne zamenjuje IndexNow verifikacioni ključ PWA početnom stranicom', () => {
    const vite = read('vite.config.ts');
    expect(vite).toContain('[a-z0-9-]{8,128}\\.txt');
  });

  it('preusmerava javne privacy i support rute na PWA ulaz na Renderu', () => {
    const render = read('render.yaml');
    expect(render).toContain('type: rewrite');
    expect(render).toContain('source: /*');
    expect(render).toContain('destination: /index.html');
  });

  it('isporučuje fizičku stranicu privatnosti i za validatore koji koriste HEAD', () => {
    const privacy = read('static/privacy/index.html');
    expect(privacy).toContain('<title>WortWelt Datenschutz</title>');
    expect(privacy).toContain('keine Werbung');
    expect(privacy).toContain('kein Tracking');
    expect(privacy).toContain('WortWelt verwendet kein Mikrofon');
    expect(privacy).toContain('href="/support/"');
    expect(privacy.toLowerCase()).not.toContain('slovolov');
  });

  it('native omoti koriste isti lokalni dist, bez udaljenog WebView URL-a', () => {
    const capacitor = read('capacitor.config.ts');
    expect(capacitor).toContain("appId: 'de.wortwelt.app'");
    expect(capacitor).toContain("webDir: 'dist'");
    expect(capacitor).not.toContain('server:');
  });

  it('TypeScript build ne uvlači nasleđene Slovolov module', () => {
    const config = read('tsconfig.app.json');
    expect(config).toContain('src/WortWeltApp.tsx');
    expect(config).not.toContain('"include": ["src"]');
  });

  it('isporučuje kompletan lokalni nemački audio paket bez TTS fallback-a', () => {
    const audioRoot = resolve(root, 'static/audio/de');
    const count = (path: string): number => readdirSync(path, { withFileTypes: true }).reduce(
      (total, item) => total + (item.isDirectory() ? count(resolve(path, item.name)) : item.name.endsWith('.mp3') ? 1 : 0), 0
    );
    // 30 slova + 91 reč + 101 broj + povratne poruke + 12 priča sa rečenicama.
    expect(count(audioRoot)).toBe(273);
    const audioService = read('src/services/wortweltAudio.ts');
    expect(audioService).not.toContain('speechSynthesis');
    expect(audioService).not.toContain('SpeechSynthesis');
  });

  it('ima stvarni snimak za svaki zvuk koji dostupni tokovi mogu da zatraže', () => {
    const audioPath = (asset: string) => resolve(root, 'static', germanAudioUrl(asset).replace(/^\//, ''));
    const requested = [
      ...germanLetters.map(({ upper }) => `letters/${upper}`),
      ...germanLetters.flatMap(({ words }) => words.map(({ word }) => `words/${word}`)),
      ...COUNTING_LESSONS.map(({ value }) => `numbers/${value}`),
      ...READING_STORIES.flatMap((story) => story.sentences.map((_, index) => `stories/${story.id}-${index + 1}`)),
      'feedback/bravo', 'feedback/bravo-next-letter', 'feedback/try-again'
    ];

    expect(requested.every((asset) => existsSync(audioPath(asset)))).toBe(true);
  });

  it('ne isporučuje mikrofon, snimanje glasa ni govornu vežbu za decu', () => {
    const app = read('src/WortWeltApp.tsx');
    expect(app).not.toContain('VoicePractice');
    expect(app).not.toContain('voiceEnabled');
    expect(app).not.toContain('Sprechwerkstatt');
    expect(existsSync(resolve(root, 'src/components/VoicePractice.tsx'))).toBe(false);
    const privacy = read('static/privacy/index.html');
    expect(privacy).toContain('fordert keine Mikrofonberechtigung an');
    expect(privacy).not.toContain('Sprechübung');
  });

  it('isporučuje fizičku stranicu podrške kada hosting ne primenjuje SPA rewrite', () => {
    const support = read('static/support/index.html');
    expect(support).toContain('<title>WortWelt Hilfe &amp; Support</title>');
    expect(support).toContain('ohne Konto');
    expect(support).toContain('Datenschutz');
    expect(support).toContain('<link rel="canonical" href="https://wortwelt.onrender.com/support/" />');
    expect(support).toContain('href="/deutsches-alphabet/"');
    expect(support).toContain('href="/erste-deutsche-woerter/"');
    expect(support).toContain('href="/buchstaben-karten/"');
    expect(support).toContain('href="https://play.google.com/store/apps/details?id=de.wortwelt.app"');
    expect(support).toContain('href="https://apps.apple.com/de/app/wortwelt/id6799439071"');
  });

  it('isporučuje završenu, prepoznatljivu mobilnu ikonu umesto podrazumevane Capacitor ikone', () => {
    const iosIcon = resolve(root, 'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png');
    const androidIcon = resolve(root, 'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png');
    expect(readFileSync(iosIcon).byteLength).toBeGreaterThan(100_000);
    expect(readFileSync(androidIcon).byteLength).toBeGreaterThan(10_000);
  });

});
