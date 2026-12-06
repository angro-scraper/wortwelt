import { describe, expect, it, vi } from 'vitest';
import { shareWortWelt } from './parentShare';

describe('roditeljsko deljenje WortWelt-a', () => {
  it('nudi roditelju sistemsko deljenje vodiča bez analitike', async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    const writeText = vi.fn().mockResolvedValue(undefined);

    await expect(shareWortWelt({ share, clipboard: { writeText } })).resolves.toBe('shared');
    expect(share).toHaveBeenCalledWith(expect.objectContaining({
      title: 'WortWelt – Deutsch lernen für Kinder',
      url: 'https://wortwelt.onrender.com/deutsch-lernen/'
    }));
    expect(writeText).not.toHaveBeenCalled();
  });

  it('kopira isti vodič ako sistemsko deljenje nije dostupno', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);

    await expect(shareWortWelt({ clipboard: { writeText } })).resolves.toBe('copied');
    expect(writeText).toHaveBeenCalledWith('https://wortwelt.onrender.com/deutsch-lernen/');
  });

  it('poštuje otkazivanje roditelja bez neželjenog kopiranja', async () => {
    const abort = new Error('cancelled');
    abort.name = 'AbortError';
    const writeText = vi.fn().mockResolvedValue(undefined);

    await expect(shareWortWelt({ share: vi.fn().mockRejectedValue(abort), clipboard: { writeText } })).resolves.toBe('cancelled');
    expect(writeText).not.toHaveBeenCalled();
  });

  it('prijavljuje nedostupnost ako ni deljenje ni kopiranje ne uspeju', async () => {
    const writeText = vi.fn().mockRejectedValue(new Error('clipboard unavailable'));

    await expect(shareWortWelt({ clipboard: { writeText } })).resolves.toBe('unavailable');
  });
});
