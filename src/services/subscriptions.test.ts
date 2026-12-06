import { describe, expect, it, vi } from 'vitest';
import {
  WORTWELT_PREMIUM_MONTHLY_PRODUCT_ID,
  createSubscriptionManager,
  purchaseOfferFromProduct,
  registerPurchaseLifecycle,
  selectStoreOffer,
  waitForStoreOwnership,
  type SubscriptionGateway
} from './subscriptions';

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
