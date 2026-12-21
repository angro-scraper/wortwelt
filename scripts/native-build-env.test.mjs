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

  it('svaki Android Studio preBuild osvežava native web bundle sa uključenim commerce-om', () => {
    const gradle = readFileSync(resolve(process.cwd(), 'android/app/build.gradle'), 'utf8');
    expect(gradle).toMatch(/syncWortWeltNativeWebAssets/);
    expect(gradle).toMatch(/commandLine\s+'cmd\.exe',\s*'\/d',\s*'\/c',\s*'npm',\s*'run',\s*'cap:sync'/);
    expect(gradle).toMatch(/commandLine\s+'npm',\s*'run',\s*'cap:sync'/);
    expect(gradle).toMatch(/tasks\.named\('preBuild'\)\.configure\s*\{\s*dependsOn\s+tasks\.named\('syncWortWeltNativeWebAssets'\)\s*\}/);
  });

  it('Codemagic pokreće iOS workflow na aktivnoj grani i dodeljuje jedinstven TestFlight build broj', () => {
    const workflow = readFileSync(resolve(process.cwd(), 'codemagic.yaml'), 'utf8');
    expect(workflow).toContain('pattern: codex/autonomous-stabilization/wortwelt-printable-worksheet');
    expect(workflow).toContain('app-store-connect get-latest-testflight-build-number "$APP_STORE_APPLE_ID"');
    expect(workflow).toContain('agvtool new-version -all $((LATEST_BUILD_NUMBER + 1))');
    expect(workflow).toMatch(/submit_to_app_store:\s*false/);
  });
});
