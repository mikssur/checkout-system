import type { CartItem, Offer, CartCalculation } from '../types';
import { calculateCart } from '../utils';

export const useOffers = (items: CartItem[], offers: Offer[]): CartCalculation => {
  return calculateCart(items, offers);
};
