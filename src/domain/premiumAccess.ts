/**
 * Paid entitlements must be re-read from the native store after an app restart.
 * A local boolean is not proof that a subscription is still active.
 */
export function initialPremiumAccess(storedAccess: boolean, commerceEnabled: boolean): boolean {
  return commerceEnabled ? false : storedAccess;
}
