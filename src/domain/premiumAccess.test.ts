import { describe, expect, it } from 'vitest';
import { initialPremiumAccess } from './premiumAccess';

describe('Premium entitlement storage', () => {
  it('ne veruje zastareloj lokalnoj premium zastavici kada native prodavnica može da potvrdi nalog', () => {
    expect(initialPremiumAccess(true, true)).toBe(false);
  });

  it('zadržava lokalno stanje samo u web prototipu bez naplate', () => {
    expect(initialPremiumAccess(true, false)).toBe(true);
    expect(initialPremiumAccess(false, false)).toBe(false);
  });
});
