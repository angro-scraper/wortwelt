import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { hasSubscriptionProduct, nativeBuildEnv } from './native-build-env.mjs';

describe('WortWelt native build pretplate', () => {
  it('uvek uključuje prodavničku kupovinu, čak i ako je lokalno isključena', () => {
    expect(nativeBuildEnv({ VITE_COMMERCE_ENABLED: 'false' }).VITE_COMMERCE_ENABLED).toBe('true');
  });

  it('odbija web paket bez stvarnog ID-a pretplate', () => {
    expect(hasSubscriptionProduct(['const unrelated = true;'])).toBe(false);
    expect(hasSubscriptionProduct(['const id = "de.wortwelt.app.premium.monthly";'])).toBe(true);
  });

  it('standardni Capacitor sync ide kroz provereni native build', () => {
    const scripts = JSON.parse(readFileSync(resolve(process.cwd(), 'package.json'), 'utf8')).scripts;
    expect(scripts['cap:sync']).toBe('node scripts/sync-native.mjs');
  });
});
