import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('WortWelt organski linkovi ka roditeljskim kanalima', () => {
  const guides = [
    'static/deutsch-lernen/index.html',
    'static/deutsch-im-alltag/index.html',
    'static/deutsches-alphabet/index.html',
    'static/erste-deutsche-woerter/index.html',
    'static/buchstaben-schreiben/index.html',
    'static/deutsche-geschichten/index.html',
    'static/buchstaben-karten/index.html'
  ];

  it('svaki roditeljski vodič povezuje zvanični Facebook i YouTube nalog', () => {
    for (const path of guides) {
      const guide = readFileSync(path, 'utf8');
      const footer = guide.match(/<footer>([\s\S]*?)<\/footer>/)?.[1] ?? guide.slice(-1200);

      expect(footer, `${path} mora da poveže Facebook stranicu`).toContain(
        'https://www.facebook.com/profile.php?id=61597980440477'
      );
      expect(footer, `${path} mora da poveže YouTube kanal`).toContain(
        'https://www.youtube.com/@WortWeltFamilienDeutsch'
      );
      expect(footer, `${path} mora bezbedno da otvara spoljne profile`).toContain(
        'rel="noopener noreferrer"'
      );
    }
  });
});
