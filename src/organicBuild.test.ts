import { describe, expect, it } from 'vitest';
import { verifyOrganicOutput } from '../scripts/verify-organic-build.mjs';

const sitemap = `<?xml version="1.0"?>
<urlset>
  <url><loc>https://wortwelt.onrender.com/</loc></url>
  <url><loc>https://wortwelt.onrender.com/deutsch-lernen/</loc></url>
  <url><loc>https://wortwelt.onrender.com/deutsches-alphabet/</loc></url>
</urlset>`;
const robots = 'User-agent: *\nAllow: /\nSitemap: https://wortwelt.onrender.com/sitemap.xml\n';
const completeFiles = [
  'index.html',
  'robots.txt',
  'sitemap.xml',
  'share.js',
  'share.css',
  'deutsch-lernen/index.html',
  'deutsches-alphabet/index.html'
];

describe('organski build artefakt', () => {
  it('prihvata build u kome svi sitemap URL-ovi imaju objavljivu stranicu', () => {
    expect(verifyOrganicOutput(completeFiles, sitemap, robots)).toEqual([]);
  });

  it('prijavljuje sitemap stranicu koja nije kopirana u dist', () => {
    expect(verifyOrganicOutput(
      completeFiles.filter((file) => file !== 'deutsches-alphabet/index.html'),
      sitemap,
      robots
    )).toContain('Nedostaje ruta iz sitemap-a: deutsches-alphabet/index.html');
  });

  it('zahteva robots i sitemap sa javnim WortWelt URL-om', () => {
    const errors = verifyOrganicOutput(completeFiles, sitemap, 'User-agent: *');
    expect(errors).toContain('robots.txt ne upućuje na javni WortWelt sitemap.');
  });

  it('ne prihvata build bez skripte i stila za roditeljsko deljenje', () => {
    const errors = verifyOrganicOutput(completeFiles.filter((file) => file !== 'share.js'), sitemap, robots);
    expect(errors).toContain('Nedostaje obavezni javni fajl: share.js');
  });
});
