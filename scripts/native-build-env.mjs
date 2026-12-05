export const SUBSCRIPTION_PRODUCT_ID = 'de.wortwelt.app.premium.monthly';

export function nativeBuildEnv(baseEnv = process.env) {
  return { ...baseEnv, VITE_COMMERCE_ENABLED: 'true' };
}

export function hasSubscriptionProduct(sources) {
  return sources.some((source) => source.includes(SUBSCRIPTION_PRODUCT_ID));
}
