import { Container, Box } from '@mui/material';
import { Header } from './components/Header/Header';
import { ProductList } from './components/Products/ProductList';
import { WeeklyOffers } from './components/WeeklyOffers/WeeklyOffers';
import { products } from './data/products';
import { offers } from './data/offers';

const App = () => {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.100' }}>
      <Header />
      <Container sx={{ py: 4 }}>
        <WeeklyOffers offers={offers} />
        <ProductList products={products} />
      </Container>
    </Box>
  );
};

export default App;
