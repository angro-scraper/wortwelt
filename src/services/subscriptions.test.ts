import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  WORTWELT_PREMIUM_MONTHLY_PRODUCT_ID,
  createDefaultSubscriptionGateway,
  createSubscriptionManager,
  purchaseOfferFromProduct,
  registerPurchaseLifecycle,
  selectStoreOffer,
  waitForStoreOwnership,
  type SubscriptionGateway
} from './subscriptions';

const nativeMocks = vi.hoisted(() => ({ platform: 'android' }));

vi.mock('@capacitor/core', () => ({
  Capacitor: {
    isNativePlatform: () => true,
    getPlatform: () => nativeMocks.platform
  }
}));
vi.mock('cordova-plugin-purchase', () => ({}));

function gateway(overrides: Partial<SubscriptionGateway> = {}): SubscriptionGateway {
  return {
    initialize: vi.fn().mockResolvedValue({ available: true, owned: false, price: '3,99 €', trialDays: 7 }),
    purchase: vi.fn().mockResolvedValue({ state: 'cancelled' }),
    restore: vi.fn().mockResolvedValue({ owned: false }),
    ...overrides
  };
}

describe('WortWelt Premium pretplata', () => {
  it('proverava odobrenu kupovinu i završava je tek kad prodavnica emituje verified', () => {
    let onApproved: ((transaction: { verify: () => Promise<void> }) => void) | undefined;
    let onVerified: ((receipt: { finish: () => Promise<void> }) => void) | undefined;
    const when = {
      approved: vi.fn((callback: typeof onApproved) => { onApproved = callback; }),
      verified: vi.fn((callback: typeof onVerified) => { onVerified = callback; })
    };
    registerPurchaseLifecycle(when);

    const verify = vi.fn().mockResolvedValue(undefined);
    const finish = vi.fn().mockResolvedValue(undefined);
    onApproved?.({ verify });
    expect(verify).toHaveBeenCalledOnce();
    expect(finish).not.toHaveBeenCalled();

    onVerified?.({ finish });
    expect(finish).toHaveBeenCalledOnce();
  });

  it('koristi odvojen stabilan identifikator za mesečnu pretplatu', () => {
    expect(WORTWELT_PREMIUM_MONTHLY_PRODUCT_ID).toBe('de.wortwelt.app.premium.monthly');
  });

  it('prikazuje samo cenu i probni period koje prodavnica stvarno vrati', () => {
    expect(purchaseOfferFromProduct({
      getOffer: () => ({
        pricingPhases: [
          { price: '0,00 €', billingPeriod: 'P1W', paymentMode: 'FreeTrial' },
          { price: '3,99 €', billingPeriod: 'P1M', paymentMode: 'PayAsYouGo' }
        ]
      })
    }, false)).toEqual({ available: true, owned: false, price: '3,99 €', trialDays: 7 });
  });

  it('bira Google Play offer sa besplatnom probom umesto osnovnog plana kada je prvi', () => {
    const defaultPlan = { pricingPhases: [{ price: '3,99 €', billingPeriod: 'P1M', paymentMode: 'PayAsYouGo' }] };
    const trialPlan = { pricingPhases: [
      { price: '0,00 €', billingPeriod: 'P1W', paymentMode: 'FreeTrial' },
      { price: '3,99 €', billingPeriod: 'P1M', paymentMode: 'PayAsYouGo' }
    ] };
    const product = { offers: [defaultPlan, trialPlan], getOffer: () => defaultPlan };

    expect(selectStoreOffer(product, true)).toBe(trialPlan);
    expect(purchaseOfferFromProduct(product, false, undefined, true)).toEqual({
      available: true,
      owned: false,
      price: '3,99 €',
      trialDays: 7
    });
  });

  it('čeka asinhrono osveženje vlasništva prodavnice nakon što se ekran kupovine zatvori', async () => {
    let owned = false;
    let onReceiptUpdated = () => {};
    const unsubscribe = vi.fn();
    const result = waitForStoreOwnership(
      () => owned,
      (listener) => {
        onReceiptUpdated = listener;
        return unsubscribe;
      },
      15_000
    );

    owned = true;
    onReceiptUpdated();

    await expect(result).resolves.toBe(true);
    expect(unsubscribe).toHaveBeenCalledOnce();
  });

  it('ne otključava premium sadržaj za otkazanu ili nepotvrđenu kupovinu', async () => {
    const syncAccess = vi.fn();
    const manager = createSubscriptionManager(gateway(), syncAccess);

    await manager.purchase();
    expect(syncAccess).not.toHaveBeenCalled();

    await createSubscriptionManager(gateway({ purchase: vi.fn().mockResolvedValue({ state: 'pending' }) }), syncAccess).purchase();
    expect(syncAccess).not.toHaveBeenCalled();
  });

  it('sinhronizuje entitlement pri pokretanju, kupovini i vraćanju', async () => {
    const syncAccess = vi.fn();
    const manager = createSubscriptionManager(gateway({
      initialize: vi.fn().mockResolvedValue({ available: true, owned: false }),
      purchase: vi.fn().mockResolvedValue({ state: 'verified' }),
      restore: vi.fn().mockResolvedValue({ owned: true })
    }), syncAccess);

    await manager.initialize();
    await manager.purchase();
    await manager.restore();

    expect(syncAccess.mock.calls).toEqual([[false], [true], [true]]);
  });

  it('spaja istovremene provere prodavnice pri pokretanju aplikacije', async () => {
    let resolveOffer!: (offer: { available: boolean; owned: boolean }) => void;
    const initialize = vi.fn(() => new Promise<{ available: boolean; owned: boolean }>((resolve) => { resolveOffer = resolve; }));
    const syncAccess = vi.fn();
    const manager = createSubscriptionManager(gateway({ initialize }), syncAccess);

    const first = manager.initialize();
    const second = manager.initialize();
    expect(initialize).toHaveBeenCalledOnce();
    resolveOffer({ available: true, owned: true });

    await expect(first).resolves.toEqual({ available: true, owned: true });
    await expect(second).resolves.toEqual({ available: true, owned: true });
    expect(syncAccess).toHaveBeenCalledExactlyOnceWith(true);
  });

  it('ne otključava Premium kada restore ne pronađe važeću kupovinu', async () => {
    const syncAccess = vi.fn();
    const manager = createSubscriptionManager(gateway({
      restore: vi.fn().mockResolvedValue({ owned: false, message: 'Aktivna pretplata nije pronađena.' })
    }), syncAccess);

    const result = await manager.restore();

    expect(result).toEqual({ owned: false, message: 'Aktivna pretplata nije pronađena.' });
    expect(syncAccess).toHaveBeenCalledExactlyOnceWith(false);
  });

  it('ne otključava Premium kada prodavnica vrati grešku pri kupovini', async () => {
    const syncAccess = vi.fn();
    const manager = createSubscriptionManager(gateway({
      purchase: vi.fn().mockResolvedValue({ state: 'failed', message: 'Billing unavailable' })
    }), syncAccess);

    const result = await manager.purchase();

    expect(result.state).toBe('failed');
    expect(syncAccess).not.toHaveBeenCalled();
  });
});

type NativeStoreFixture = {
  store: Record<string, any>;
  sdk: Record<string, any>;
  ownership: { active: boolean };
  paidOffer: Record<string, any>;
  trialOffer: Record<string, any>;
  triggerReceiptsReady(): void;
};

function nativeStoreFixture(): NativeStoreFixture {
  const ownership = { active: false };
  const receiptListeners = new Set<() => void>();
  const receiptsReadyListeners = new Set<() => void>();
  const paidOffer = {
    id: 'premium-monthly',
    pricingPhases: [{ price: '3,99 €', billingPeriod: 'P1M', paymentMode: 'PayAsYouGo' }]
  };
  const trialOffer = {
    id: 'trial-7d',
    pricingPhases: [
      { price: '0,00 €', billingPeriod: 'P1W', paymentMode: 'FreeTrial' },
      { price: '3,99 €', billingPeriod: 'P1M', paymentMode: 'PayAsYouGo' }
    ]
  };
  const product = {
    offers: [paidOffer, trialOffer],
    pricing: { price: '3,99 €' },
    getOffer: () => paidOffer
  };
  const when = {
    approved: vi.fn(),
    verified: vi.fn(),
    receiptUpdated: vi.fn((listener: () => void) => receiptListeners.add(listener)),
    receiptsReady: vi.fn((listener: () => void) => receiptsReadyListeners.add(listener))
  };
  const store = {
    minTimeBetweenUpdates: 30_000,
    register: vi.fn(),
    initialize: vi.fn().mockImplementation(async () => {
      for (const listener of receiptsReadyListeners) listener();
      return [];
    }),
    when: vi.fn(() => when),
    get: vi.fn(() => product),
    owned: vi.fn(() => ownership.active),
    update: vi.fn().mockResolvedValue(undefined),
    order: vi.fn().mockImplementation(async () => {
      ownership.active = true;
      for (const listener of receiptListeners) listener();
      return undefined;
    }),
    restorePurchases: vi.fn().mockImplementation(async () => {
      ownership.active = true;
      for (const listener of receiptListeners) listener();
      return undefined;
    }),
    off: vi.fn((listener: () => void) => receiptListeners.delete(listener))
  };

  return {
    store,
    ownership,
    paidOffer,
    trialOffer,
    triggerReceiptsReady: () => {
      for (const listener of receiptsReadyListeners) listener();
    },
    sdk: {
      Platform: { GOOGLE_PLAY: 'google-play', APPLE_APPSTORE: 'apple-appstore' },
      ProductType: { PAID_SUBSCRIPTION: 'paid-subscription' },
      ErrorCode: { PAYMENT_CANCELLED: 'payment-cancelled' },
      store
    }
  };
}

describe('WortWelt native subscription gateway', () => {
  let fixture: NativeStoreFixture;

  beforeEach(() => {
    vi.stubEnv('VITE_COMMERCE_ENABLED', 'true');
    fixture = nativeStoreFixture();
    vi.stubGlobal('CdvPurchase', fixture.sdk);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it('sačekuje učitavanje native računa pre nego što izračuna postojeće vlasništvo', async () => {
    nativeMocks.platform = 'android';
    fixture.store.initialize.mockResolvedValue([]);
    const gateway = createDefaultSubscriptionGateway();

    let completed = false;
    const initialization = gateway.initialize().then((offer) => {
      completed = true;
      return offer;
    });
    await Promise.resolve();

    expect(fixture.store.owned).not.toHaveBeenCalled();
    expect(completed).toBe(false);

    fixture.triggerReceiptsReady();
    await expect(initialization).resolves.toMatchObject({ available: true, owned: false });
    expect(fixture.store.owned).toHaveBeenCalledOnce();
  });

  it('registruje i naručuje Google Play pretplatu sa dostupnom sedmodnevnom probom', async () => {
    nativeMocks.platform = 'android';
    const gateway = createDefaultSubscriptionGateway();

    await expect(gateway.initialize()).resolves.toMatchObject({
      available: true,
      owned: false,
      price: '3,99 €',
      trialDays: 7
    });
    expect(fixture.store.register).toHaveBeenCalledWith({
      id: WORTWELT_PREMIUM_MONTHLY_PRODUCT_ID,
      type: 'paid-subscription',
      platform: 'google-play'
    });
    expect(fixture.store.initialize).toHaveBeenCalledWith(['google-play']);

    await expect(gateway.purchase()).resolves.toEqual({ state: 'verified' });
    expect(fixture.store.order).toHaveBeenCalledWith(fixture.trialOffer);
    expect(fixture.ownership.active).toBe(true);
  });

  it('usmerava iOS kupovinu ka Apple App Store-u i koristi ponudu koju vrati Apple', async () => {
    nativeMocks.platform = 'ios';
    const gateway = createDefaultSubscriptionGateway();

    await expect(gateway.initialize()).resolves.toMatchObject({
      available: true,
      owned: false,
      price: '3,99 €'
    });
    expect(fixture.store.register).toHaveBeenCalledWith({
      id: WORTWELT_PREMIUM_MONTHLY_PRODUCT_ID,
      type: 'paid-subscription',
      platform: 'apple-appstore'
    });
    expect(fixture.store.initialize).toHaveBeenCalledWith(['apple-appstore']);

    await expect(gateway.purchase()).resolves.toEqual({ state: 'verified' });
    expect(fixture.store.order).toHaveBeenCalledWith(fixture.paidOffer);
  });

  it('vraća kupovine preko native store-a umesto da otključava Premium lokalno', async () => {
    nativeMocks.platform = 'android';
    const gateway = createDefaultSubscriptionGateway();

    await expect(gateway.restore()).resolves.toEqual({ owned: true });
    expect(fixture.store.restorePurchases).toHaveBeenCalledOnce();
    expect(fixture.ownership.active).toBe(true);
  });

  it('prepoznaje eksplicitno otkazivanje kroz grešku prodavnice', async () => {
    nativeMocks.platform = 'android';
    fixture.store.order.mockResolvedValue({ code: 'payment-cancelled', message: 'Cancelled' });
    const gateway = createDefaultSubscriptionGateway();

    await expect(gateway.purchase()).resolves.toEqual({ state: 'cancelled', message: 'Cancelled' });
  });
});
