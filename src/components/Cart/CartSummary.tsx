import { Box, Typography, Divider, Chip } from '@mui/material';
import type { CartCalculation } from '../../types';
import { formatPrice } from '../../utils';

interface CartSummaryProps {
  calculation: CartCalculation;
}

export const CartSummary = ({ calculation }: CartSummaryProps) => {
  const { subtotal, total, totalSavings, appliedOffers } = calculation;

  return (
    <Box sx={{ p: 2 }}>
      <Divider sx={{ mb: 2 }} />

      {appliedOffers.length > 0 && (
        <Box sx={{ mb: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            Applied Offers:
          </Typography>
          {appliedOffers.map((applied) => (
            <Chip
              key={applied.offer.id}
              label={`${applied.offer.productId} x${applied.offer.requiredQuantity} (-${formatPrice(applied.savings)})`}
              color="primary"
              size="small"
              sx={{ mr: 0.5, mb: 0.5 }}
            />
          ))}
        </Box>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography>Subtotal:</Typography>
        <Typography>{formatPrice(subtotal)}</Typography>
      </Box>

      {totalSavings > 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Typography color="success.main">Savings:</Typography>
          <Typography color="success.main">-{formatPrice(totalSavings)}</Typography>
        </Box>
      )}

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h6">Total:</Typography>
        <Typography variant="h6">{formatPrice(total)}</Typography>
      </Box>
    </Box>
  );
};
