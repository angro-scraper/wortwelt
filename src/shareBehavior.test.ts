import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it, vi } from 'vitest';

const script = readFileSync('static/share.js', 'utf8');

function installShareButton(options: {
  share?: (payload: unknown) => Promise<void>;
  writeText?: (url: string) => Promise<void>;
} = {}) {
  let onClick: (() => Promise<void>) | undefined;
  const button = {
    hidden: true,
    addEventListener: vi.fn((_event: string, callback: () => Promise<void>) => { onClick = callback; })
  };
  const status = { textContent: '' };
  const document = {
    querySelectorAll: () => [button],
    querySelector: (selector: string) => {
      if (selector === '[data-share-guide-status]') return status;
      if (selector === 'meta[name="description"]') return { content: 'Ein kostenloser Familienguide.' };
      if (selector === 'link[rel="canonical"]') return { href: 'https://wortwelt.onrender.com/deutsches-alphabet/' };
      return null;
    },
    title: 'Das deutsche Alphabet | WortWelt'
  };
  const navigator = {
    ...(options.share ? { share: options.share } : {}),
    ...(options.writeText ? { clipboard: { writeText: options.writeText } } : {})
  };

  runInNewContext(script, {
    document,
    navigator,
    window: { location: { href: 'https://wortwelt.onrender.com/fallback/' } },
    DOMException
  });

  return { button, status, click: onClick };
}

describe('deljenje WortWelt roditeljskih vodiča', () => {
  it('nudi sistemsko deljenje i prosleđuje naslov, opis i kanonski URL', async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    const { button, status, click } = installShareButton({ share });

    expect(button.hidden).toBe(false);
    await click?.();

    expect(share).toHaveBeenCalledWith({
      title: 'Das deutsche Alphabet | WortWelt',
      text: 'Ein kostenloser Familienguide.',
      url: 'https://wortwelt.onrender.com/deutsches-alphabet/'
    });
    expect(status.textContent).toContain('mit anderen Eltern');
  });

  it('kopira kanonski URL ako sistemsko deljenje nije dostupno', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const { button, status, click } = installShareButton({ writeText });

    expect(button.hidden).toBe(false);
    await click?.();

    expect(writeText).toHaveBeenCalledExactlyOnceWith('https://wortwelt.onrender.com/deutsches-alphabet/');
    expect(status.textContent).toContain('Link kopiert');
  });

  it('sakriva dugme kada browser ne podržava deljenje ni clipboard', () => {
    const { button, click } = installShareButton();

    expect(button.hidden).toBe(true);
    expect(click).toBeUndefined();
  });
});
