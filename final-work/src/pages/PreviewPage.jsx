import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Typography,
} from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import Header from '../components/Header';
import { fetchProducts } from '../redux/productsSlice';

function PreviewPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <Box className="preview-page">
      <Header />

      <Button
        variant="contained"
        color="success"
        className="back-button"
        onClick={() => navigate('/products')}
      >
        Back to Products
      </Button>

      <Grid container spacing={4} className="cards-wrapper">
        {items.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card className="product-card">
              <CardMedia
                component="img"
                height="180"
                image={product.photo}
                alt={product.name}
              />

              <CardContent>
                <Typography className="card-title">
                  {product.name}
                </Typography>

                <Typography color="text.secondary">
                  {product.category}
                </Typography>

                <Typography className="price">
                  {product.price} ₴
                </Typography>

                <Typography>
                  Quantity: {product.quantity}
                </Typography>

                <Typography sx={{ mt: 2 }}>
                  {product.description}
                </Typography>

                <Typography className="ready">
                  <ShoppingCart fontSize="small" />
                  Ready for shipping
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default PreviewPage;