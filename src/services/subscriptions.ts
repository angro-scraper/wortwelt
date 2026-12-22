import { Capacitor } from '@capacitor/core';
import { CdvPurchase } from 'capacitor-plugin-cdv-purchase';
import { WORTWELT_PREMIUM_MONTHLY_PRODUCT_ID, isCommerceEnabled } from '../config/commerce';

export { WORTWELT_PREMIUM_MONTHLY_PRODUCT_ID };

export type PurchaseOffer = {
  available: boolean;
  owned: boolean;
  price?: string;
  trialDays?: number;
  reason?: string;
};

export type PurchaseResult = {
  state: 'purchased' | 'pending' | 'cancelled' | 'unavailable' | 'failed';
  message?: string;
};

export type RestoreResult = { owned: boolean; message?: string };

export interface SubscriptionGateway {
  initialize(): Promise<PurchaseOffer>;
  purchase(): Promise<PurchaseResult>;
  restore(): Promise<RestoreResult>;
}

export function registerPurchaseLifecycle(when: Pick<CdvPurchase.When, 'approved' | 'verified'>, validatorConfigured: boolean): void {
  when.approved((transaction) => {
    if (validatorConfigured) {
      void transaction.verify();
    } else if (!transaction.isPending) {
      // Without a receipt validator, the native store's approved transaction is
      // the local source of truth. Finalize it so Play acknowledges purchases
      // and StoreKit removes completed transactions from its unfinished queue.
      void transaction.finish();
    }
  });
  when.verified((receipt) => { void receipt.finish(); });
}

type PricingPhaseLike = { price?: string; billingPeriod?: string; paymentMode?: string };
type StoreOfferLike = { pricingPhases?: PricingPhaseLike[] };
type StoreProductLike = {
  offers?: StoreOfferLike[];
  pricing?: { price?: string };
  getOffer(): StoreOfferLike | undefined;
};

function trialDaysFromBillingPeriod(period?: string): number | undefined {
  const match = period && /^P(\d+)(D|W)$/.exec(period);
  return match ? Number(match[1]) * (match[2] === 'W' ? 7 : 1) : undefined;
}

export function selectStoreOffer<T extends StoreOfferLike>(product: { offers?: T[]; getOffer(): T | undefined } | undefined, preferFreeTrial = false): T | undefined {
  if (!product) return undefined;
  if (preferFreeTrial) {
    const trialOffer = product.offers?.find((candidate) => candidate.pricingPhases?.some((phase) => phase.paymentMode === 'FreeTrial'));
    if (trialOffer) return trialOffer;
  }
  return product.getOffer();
}

export function purchaseOfferFromProduct(product: StoreProductLike | undefined, owned: boolean, reason?: string, preferFreeTrial = false): PurchaseOffer {
  const offer = selectStoreOffer(product, preferFreeTrial);
  if (!offer) return { available: false, owned, reason: reason || 'Premium ponuda još nije učitana iz prodavnice.' };

  const phases = offer.pricingPhases ?? [];
  const trial = phases.find((phase) => phase.paymentMode === 'FreeTrial');
  const paid = [...phases].reverse().find((phase) => phase.paymentMode !== 'FreeTrial');
  const price = paid?.price ?? product?.pricing?.price;
  if (!price) return { available: false, owned, reason: 'Premium ponuda još nema potvrđenu cenu.' };

  return { available: true, owned, price, ...(trialDaysFromBillingPeriod(trial?.billingPeriod) ? { trialDays: trialDaysFromBillingPeriod(trial?.billingPeriod) } : {}) };
}

export function waitForStoreOwnership(
  isOwned: () => boolean,
  subscribe: (onReceiptUpdated: () => void) => () => void,
  timeoutMs = 15_000
): Promise<boolean> {
  if (isOwned()) return Promise.resolve(true);

  return new Promise((resolve) => {
    let settled = false;
    let unsubscribe = () => {};
    const timer = setTimeout(() => finish(isOwned()), timeoutMs);
    const finish = (owned: boolean) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      unsubscribe();
      resolve(owned);
    };

    unsubscribe = subscribe(() => {
      if (isOwned()) finish(true);
    });
    if (settled) unsubscribe();
  });
}

export function createSubscriptionManager(gateway: SubscriptionGateway, setAccess: (active: boolean) => void) {
  let initializing: Promise<PurchaseOffer> | undefined;
  return {
    initialize: () => {
      if (!initializing) {
        const request = gateway.initialize().then((offer) => {
          setAccess(offer.owned);
          return offer;
        }).finally(() => {
          if (initializing === request) initializing = undefined;
        });
        initializing = request;
      }
      return initializing;
    },
    purchase: async () => {
      const result = await gateway.purchase();
      if (result.state === 'purchased') setAccess(true);
      return result;
    },
    restore: async () => {
      const result = await gateway.restore();
      setAccess(result.owned);
      return result;
    }
  };
}

function webGateway(): SubscriptionGateway {
  const reason = 'Pretplata je dostupna samo u instaliranoj Android ili iOS aplikaciji.';
  return {
    initialize: async () => ({ available: false, owned: false, reason }),
    purchase: async () => ({ state: 'unavailable', message: reason }),
    restore: async () => ({ owned: false, message: reason })
  };
}

function nativeGateway(): SubscriptionGateway {
  const platform = Capacitor.getPlatform() === 'ios' ? CdvPurchase.Platform.APPLE_APPSTORE : CdvPurchase.Platform.GOOGLE_PLAY;
  const preferFreeTrialOffer = platform === CdvPurchase.Platform.GOOGLE_PLAY;
  const store = CdvPurchase.store;
  let registered = false;
  let initialized = false;
  let receiptsLoaded = false;
  let resolveReceiptsLoaded!: () => void;
  const receiptsReadiness = new Promise<void>((resolve) => { resolveReceiptsLoaded = resolve; });
  store.when().receiptsReady(() => {
    receiptsLoaded = true;
    resolveReceiptsLoaded();
  });
  const product = () => store.get(WORTWELT_PREMIUM_MONTHLY_PRODUCT_ID, platform);
  const owns = () => store.owned({ id: WORTWELT_PREMIUM_MONTHLY_PRODUCT_ID, platform });
  const waitForReceiptsLoaded = () => {
    if (receiptsLoaded) return Promise.resolve(true);
    return new Promise<boolean>((resolve) => {
      let settled = false;
      const finish = (ready: boolean) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        resolve(ready);
      };
      const timeout = setTimeout(() => finish(false), 10_000);
      void receiptsReadiness.then(() => finish(true));
    });
  };
  const waitForOwnership = () => waitForStoreOwnership(owns, (onReceiptUpdated) => {
    const listener = () => onReceiptUpdated();
    store.when().receiptUpdated(listener);
    return () => store.off(listener);
  });

  const refresh = async () => {
    const previous = store.minTimeBetweenUpdates;
    store.minTimeBetweenUpdates = 0;
    try { await store.update(); } finally { store.minTimeBetweenUpdates = previous; }
  };

  const initialize = async (): Promise<PurchaseOffer> => {
    if (!registered) {
      store.register({ id: WORTWELT_PREMIUM_MONTHLY_PRODUCT_ID, type: CdvPurchase.ProductType.PAID_SUBSCRIPTION, platform });
      registerPurchaseLifecycle(store.when(), Boolean(store.validator));
      registered = true;
    }
    const errors = initialized ? (await refresh(), []) : await store.initialize([platform]);
    initialized = true;
    if (!(await waitForReceiptsLoaded())) {
      return { available: false, owned: false, reason: 'Prodavnica još učitava prethodne kupovine. Pokušaj ponovo za trenutak.' };
    }
    const error = errors.find((entry) => entry.productId === WORTWELT_PREMIUM_MONTHLY_PRODUCT_ID || entry.platform === platform);
    // Play exposes base-plan offers and trial pricing phases separately. On
    // Apple, introductory pricing is part of the default "$" offer; a separate
    // discount offer requires signed StoreKit offer parameters we do not have.
    return purchaseOfferFromProduct(product(), owns(), error?.message, preferFreeTrialOffer);
  };

  return {
    initialize,
    purchase: async () => {
      const offerState = await initialize();
      if (offerState.owned) return { state: 'purchased' };
      const offer = selectStoreOffer(product(), preferFreeTrialOffer);
      if (!offer) return { state: 'unavailable', message: offerState.reason };
      const error = await store.order(offer);
      if (error) return { state: error.code === CdvPurchase.ErrorCode.PAYMENT_CANCELLED ? 'cancelled' : 'failed', message: error.message };
      await refresh();
      return await waitForOwnership()
        ? { state: 'purchased' }
        : { state: 'pending', message: 'Kupovina čeka potvrdu prodavnice. Proveri ponovo za trenutak ili izaberi „Kauf wiederherstellen”.' };
    },
    restore: async () => {
      await initialize();
      const error = await store.restorePurchases();
      if (error) return { owned: false, message: error.message };
      await refresh();
      const owned = await waitForOwnership();
      return { owned, message: owned ? undefined : 'Aktivna pretplata nije pronađena.' };
    }
  };
}

export function createDefaultSubscriptionGateway(): SubscriptionGateway {
  if (!isCommerceEnabled()) return webGateway();
  return nativeGateway();
}
