import { describe, it, expect } from 'vitest';
import { formatPrice, roundPrice } from '../priceCalculator';

describe('priceCalculator', () => {
  describe('formatPrice', () => {
    it('formats price with euro symbol', () => {
      expect(formatPrice(1.5)).toBe('€1.50');
    });

    it('formats zero price', () => {
      expect(formatPrice(0)).toBe('€0.00');
    });

    it('formats price with many decimals', () => {
      expect(formatPrice(1.999)).toBe('€2.00');
    });
  });

  describe('roundPrice', () => {
    it('rounds to 2 decimal places', () => {
      expect(roundPrice(1.234)).toBe(1.23);
    });

    it('rounds up correctly', () => {
      expect(roundPrice(1.235)).toBe(1.24);
    });

    it('handles whole numbers', () => {
      expect(roundPrice(5)).toBe(5);
    });
  });
});
