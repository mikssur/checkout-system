import { Card, CardContent, Typography, Button, Box } from '@mui/material';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import type { Product } from '../../types';
import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem } = useCart();

  return (
    <Card>
      <CardContent>
        <Box sx={{ fontSize: 48, textAlign: 'center', mb: 1 }}>
          {product.image}
        </Box>
        <Typography variant="h6" component="h2" gutterBottom>
          {product.name}
        </Typography>
        <Typography variant="h5" color="primary" gutterBottom>
          {formatPrice(product.price)}
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddShoppingCartIcon />}
          onClick={() => addItem(product)}
          fullWidth
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
};
