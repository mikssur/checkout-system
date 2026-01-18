export const formatPrice = (price: number): string => {
  return `€${price.toFixed(2)}`;
};

export const roundPrice = (price: number): number => {
  return Math.round(price * 100) / 100;
};
