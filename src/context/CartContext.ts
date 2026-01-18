import { createContext } from 'react';
import type { Product, CartItem } from '../types';

export interface CartContextValue {
  items: CartItem[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
}

export const CartContext = createContext<CartContextValue | null>(null);
