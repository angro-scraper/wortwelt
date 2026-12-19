import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('IndexNow javna verifikacija WortWelt domena', () => {
  it('ima tačno jedan ispravno imenovan ključ-fajl čiji sadržaj odgovara imenu', () => {
    const keyFiles = readdirSync('static').filter((file) => /^[a-z0-9-]{8,128}\.txt$/i.test(file));

    expect(keyFiles).toHaveLength(1);
    const key = keyFiles[0].slice(0, -4);
    expect(readFileSync(`static/${keyFiles[0]}`, 'utf8').trim()).toBe(key);
  });
});
