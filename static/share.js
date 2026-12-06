const shareButtons = document.querySelectorAll('[data-share-guide]');

for (const button of shareButtons) {
  const status = document.querySelector('[data-share-guide-status]');
  const description = document.querySelector('meta[name="description"]')?.content ?? '';
  const canonicalUrl = document.querySelector('link[rel="canonical"]')?.href ?? window.location.href;
  const canShare = typeof navigator.share === 'function';
  const canCopy = typeof navigator.clipboard?.writeText === 'function';

  if (!status || (!canShare && !canCopy)) continue;

  button.hidden = false;
  button.addEventListener('click', async () => {
    status.textContent = '';

    if (canShare) {
      try {
        await navigator.share({ title: document.title, text: description, url: canonicalUrl });
        status.textContent = 'Danke, dass du diese Idee mit anderen Eltern teilst!';
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }

    if (!canCopy) {
      status.textContent = 'Teilen war nicht möglich. Du kannst den Link aus der Adresszeile kopieren.';
      return;
    }

    try {
      await navigator.clipboard.writeText(canonicalUrl);
      status.textContent = 'Link kopiert — teile ihn gern mit anderen Eltern.';
    } catch {
      status.textContent = 'Teilen war nicht möglich. Du kannst den Link aus der Adresszeile kopieren.';
    }
  });
}
