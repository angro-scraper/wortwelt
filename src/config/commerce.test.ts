import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { isCommerceEnabled } from './commerce';

const platform = vi.hoisted(() => ({ native: false }));
vi.mock('@capacitor/core', () => ({ Capacitor: { isNativePlatform: () => platform.native } }));

describe('WortWelt store release prekidač', () => {
  afterEach(() => {
    platform.native = false;
    vi.unstubAllEnvs();
  });

  it('ostavlja sadržaj potpuno dostupan kada store izdanje nije eksplicitno uključeno', () => {
    expect(isCommerceEnabled()).toBe(false);
  });

  it('uključuje prodajne granice samo za eksplicitni store build', () => {
    platform.native = true;
    vi.stubEnv('VITE_COMMERCE_ENABLED', 'true');
    expect(isCommerceEnabled()).toBe(true);
  });

  it('ima ispravno formatiran i zaseban Google Play AAB workflow', () => {
    const workflow = readFileSync('.github/workflows/store-aab.yml', 'utf8');
    expect(workflow).toContain('name: WortWelt-Google-Play-AAB');
    expect(workflow).not.toMatch(/SLOVOLOV_/);
    expect(workflow).toMatch(/\n          name: WortWelt-Google-Play-AAB\r?\n          path: android\/app\/build\/outputs\/bundle\/release\/app-release\.aab/);
  });
});
