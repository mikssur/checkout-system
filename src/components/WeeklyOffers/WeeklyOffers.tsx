import { Box, Typography, Chip, Paper } from '@mui/material';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import type { Offer } from '../../types';
import { products } from '../../data/products';
import { formatPrice } from '../../utils';

interface WeeklyOffersProps {
  offers: Offer[];
}

export const WeeklyOffers = ({ offers }: WeeklyOffersProps) => {
  const getProductName = (productId: string) => {
    return products.find((p) => p.id === productId)?.name ?? productId;
  };

  const getRegularPrice = (offer: Offer) => {
    const product = products.find((p) => p.id === offer.productId);
    return product ? product.price * offer.requiredQuantity : 0;
  };

  return (
    <Paper sx={{ p: 2, mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <LocalOfferIcon color="primary" sx={{ mr: 1 }} />
        <Typography variant="h6">Weekly Offers</Typography>
      </Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {offers.map((offer) => (
          <Chip
            key={offer.id}
            label={`${offer.requiredQuantity}x ${getProductName(offer.productId)}: ${formatPrice(offer.discountPrice)} (was ${formatPrice(getRegularPrice(offer))})`}
            color="primary"
            variant="outlined"
          />
        ))}
      </Box>
    </Paper>
  );
};
