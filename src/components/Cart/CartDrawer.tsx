import {
  Drawer,
  Box,
  Typography,
  List,
  Button,
  IconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useCart } from '../../hooks/useCart';
import { useOffers } from '../../hooks/useOffers';
import { offers } from '../../data/offers';
import { CartItemRow } from './CartItemRow';
import { CartSummary } from './CartSummary';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export const CartDrawer = ({ open, onClose }: CartDrawerProps) => {
  const { items, clearCart } = useCart();
  const calculation = useOffers(items, offers);

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 350, height: '100%', display: 'flex', flexGrow: 1, flexDirection: 'column' }}>
        <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6">Shopping Cart</Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        {items.length === 0 ? (
          <Box sx={{ p: 2, textAlign: 'center', flexGrow: 1 }}>
            <Typography color="text.secondary">Your cart is empty</Typography>
          </Box>
        ) : (
          <>
            <List sx={{ flexGrow: 1, overflow: 'auto' }}>
              {items.map((item) => (
                <CartItemRow key={item.product.id} item={item} />
              ))}
            </List>

            <CartSummary calculation={calculation} />

            <Box sx={{ p: 2, pt: 0 }}>
              <Button variant="contained" fullWidth sx={{ mb: 1 }} onClick={clearCart}>
                Checkout
              </Button>
              <Button variant="outlined" fullWidth onClick={clearCart}>
                Clear Cart
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Drawer>
  );
};
