export type ParentShareResult = 'shared' | 'copied' | 'cancelled' | 'unavailable';

type SharePlatform = {
  share?: (data: ShareData) => Promise<void>;
  clipboard?: { writeText?: (text: string) => Promise<void> };
};

const guideUrl = 'https://wortwelt.onrender.com/deutsch-lernen/';
const shareData: ShareData = {
  title: 'WortWelt – Deutsch lernen für Kinder',
  text: 'Entdecke WortWelt: eine spielerische, werbefreie Lernwelt für Kinder, mit Buchstaben, Geschichten und kleinen Abenteuern.',
  url: guideUrl
};

export async function shareWortWelt(platform: SharePlatform = navigator): Promise<ParentShareResult> {
  if (platform.share) {
    try {
      await platform.share(shareData);
      return 'shared';
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return 'cancelled';
    }
  }

  try {
    if (!platform.clipboard?.writeText) return 'unavailable';
    await platform.clipboard.writeText(guideUrl);
    return 'copied';
  } catch {
    return 'unavailable';
  }
}
