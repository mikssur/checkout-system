import type { Offer } from '../types';

export const offers: Offer[] = [
  {
    id: 'apple-offer',
    productId: 'apple',
    requiredQuantity: 2,
    discountPrice: 0.45,
  },
  {
    id: 'eggs-offer',
    productId: 'eggs',
    requiredQuantity: 3,
    discountPrice: 4.0,
  },
  {
    id: 'milk-offer',
    productId: 'milk',
    requiredQuantity: 2,
    discountPrice: 2.0,
  },
];
