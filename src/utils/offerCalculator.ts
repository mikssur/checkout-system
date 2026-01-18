import type { CartItem, Offer, AppliedOffer, CartCalculation } from '../types';
import { roundPrice } from './priceCalculator';

export const findOfferForProduct = (
  productId: string,
  offers: Offer[]
): Offer | undefined => {
  return offers.find((offer) => offer.productId === productId);
};

export const calculateItemPrice = (
  item: CartItem,
  offers: Offer[]
): { price: number; appliedOffer?: AppliedOffer } => {
  const { product, quantity } = item;
  const offer = findOfferForProduct(product.id, offers);

  if (!offer || quantity < offer.requiredQuantity) {
    return { price: roundPrice(product.price * quantity) };
  }

  const timesApplied = Math.floor(quantity / offer.requiredQuantity);
  const remainingItems = quantity % offer.requiredQuantity;

  const discountedPrice = timesApplied * offer.discountPrice;
  const regularPrice = remainingItems * product.price;
  const totalPrice = roundPrice(discountedPrice + regularPrice);

  const priceWithoutOffer = quantity * product.price;
  const savings = roundPrice(priceWithoutOffer - totalPrice);

  return {
    price: totalPrice,
    appliedOffer: {
      offer,
      timesApplied,
      savings,
    },
  };
};

export const calculateCart = (
  items: CartItem[],
  offers: Offer[]
): CartCalculation => {
  let subtotal = 0;
  let total = 0;
  const appliedOffers: AppliedOffer[] = [];

  items.forEach((item) => {
    subtotal += roundPrice(item.product.price * item.quantity);

    const { price, appliedOffer } = calculateItemPrice(item, offers);
    total += price;

    if (appliedOffer && appliedOffer.savings > 0) {
      appliedOffers.push(appliedOffer);
    }
  });

  return {
    subtotal: roundPrice(subtotal),
    total: roundPrice(total),
    totalSavings: roundPrice(subtotal - total),
    appliedOffers,
  };
};
