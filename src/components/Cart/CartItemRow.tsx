import {
  ListItem,
  ListItemText,
  IconButton,
  Box,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import DeleteIcon from '@mui/icons-material/Delete';
import type { CartItem } from '../../types';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils';

interface CartItemRowProps {
  item: CartItem;
}

export const CartItemRow = ({ item }: CartItemRowProps) => {
  const { updateQuantity, removeItem } = useCart();
  const { product, quantity } = item;

  return (
    <ListItem
      secondaryAction={
        <IconButton edge="end" onClick={() => removeItem(product.id)}>
          <DeleteIcon />
        </IconButton>
      }
    >
      <Box sx={{ mr: 2, fontSize: 32 }}>{product.image}</Box>
      <ListItemText
        primary={product.name}
        secondary={formatPrice(product.price)}
      />
      <Box sx={{ display: 'flex', alignItems: 'center', mr: 2 }}>
        <IconButton
          size="small"
          onClick={() => updateQuantity(product.id, quantity - 1)}
        >
          <RemoveIcon />
        </IconButton>
        <Typography sx={{ mx: 1, minWidth: 20, textAlign: 'center' }}>
          {quantity}
        </Typography>
        <IconButton
          size="small"
          onClick={() => updateQuantity(product.id, quantity + 1)}
        >
          <AddIcon />
        </IconButton>
      </Box>
    </ListItem>
  );
};
