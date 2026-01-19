import { describe, it, expect } from 'vitest';
import {
  findOfferForProduct,
  calculateItemPrice,
  calculateCart,
} from '../offerCalculator';
import type { CartItem, Offer, Product } from '../../types';

const apple: Product = { id: 'apple', name: 'Apple', price: 0.3 };
const milk: Product = { id: 'milk', name: 'Milk', price: 1.2 };
const bread: Product = { id: 'bread', name: 'Bread', price: 0.8 };

const offers: Offer[] = [
  { id: 'apple-offer', productId: 'apple', requiredQuantity: 2, discountPrice: 0.45 },
  { id: 'milk-offer', productId: 'milk', requiredQuantity: 2, discountPrice: 2.0 },
];

describe('offerCalculator', () => {
  describe('findOfferForProduct', () => {
    it('finds offer for product', () => {
      const offer = findOfferForProduct('apple', offers);
      expect(offer?.id).toBe('apple-offer');
    });

    it('returns undefined when no offer exists', () => {
      const offer = findOfferForProduct('bread', offers);
      expect(offer).toBeUndefined();
    });
  });

  describe('calculateItemPrice', () => {
    it('calculates price without offer', () => {
      const item: CartItem = { product: bread, quantity: 3 };
      const result = calculateItemPrice(item, offers);

      expect(result.price).toBe(2.4);
      expect(result.appliedOffer).toBeUndefined();
    });

    it('calculates price with offer applied once', () => {
      const item: CartItem = { product: apple, quantity: 2 };
      const result = calculateItemPrice(item, offers);

      expect(result.price).toBe(0.45);
      expect(result.appliedOffer?.timesApplied).toBe(1);
      expect(result.appliedOffer?.savings).toBe(0.15);
    });

    it('calculates price with offer applied multiple times', () => {
      const item: CartItem = { product: apple, quantity: 5 };
      const result = calculateItemPrice(item, offers);

      // 2 offers (4 apples) = 0.90, 1 regular = 0.30
      expect(result.price).toBe(1.2);
      expect(result.appliedOffer?.timesApplied).toBe(2);
      expect(result.appliedOffer?.savings).toBe(0.3);
    });

    it('does not apply offer when quantity is insufficient', () => {
      const item: CartItem = { product: apple, quantity: 1 };
      const result = calculateItemPrice(item, offers);

      expect(result.price).toBe(0.3);
      expect(result.appliedOffer).toBeUndefined();
    });
  });

  describe('calculateCart', () => {
    it('calculates empty cart', () => {
      const result = calculateCart([], offers);

      expect(result.subtotal).toBe(0);
      expect(result.total).toBe(0);
      expect(result.totalSavings).toBe(0);
      expect(result.appliedOffers).toHaveLength(0);
    });

    it('calculates cart with multiple items and offers', () => {
      const items: CartItem[] = [
        { product: apple, quantity: 4 },
        { product: milk, quantity: 2 },
        { product: bread, quantity: 1 },
      ];

      const result = calculateCart(items, offers);

      // Subtotal: 4*0.30 + 2*1.20 + 1*0.80 = 1.20 + 2.40 + 0.80 = 4.40
      expect(result.subtotal).toBe(4.4);

      // Total: 2*0.45 + 2.00 + 0.80 = 0.90 + 2.00 + 0.80 = 3.70
      expect(result.total).toBe(3.7);

      // Savings: 4.40 - 3.70 = 0.70
      expect(result.totalSavings).toBe(0.7);

      expect(result.appliedOffers).toHaveLength(2);
    });
  });
});
