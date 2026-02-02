export interface Product {
  id: string;
  name: string;
  price: number;
  image?: string;
  limit: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Offer {
  id: string;
  productId: string;
  requiredQuantity: number;
  discountPrice: number;
}

export interface AppliedOffer {
  offer: Offer;
  timesApplied: number;
  savings: number;
}

export interface CartCalculation {
  subtotal: number;
  total: number;
  totalSavings: number;
  appliedOffers: AppliedOffer[];
}
