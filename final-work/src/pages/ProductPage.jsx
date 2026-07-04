import {
  Box,
  Button,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { Add, Delete, Edit, Preview } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

import Header from '../components/Header';
import ProductModal from '../components/ProductModal';
import DeleteModal from '../components/DeleteModal';

import {
  addProduct,
  deleteProduct,
  editProduct,
  fetchProducts,
} from '../redux/productsSlice';

function ProductPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items, loading } = useSelector((state) => state.products);

  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const openAddModal = () => {
    setSelectedProduct(null);
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const openDeleteModal = (product) => {
    setSelectedProduct(product);
    setDeleteModalOpen(true);
  };

  const submitProduct = async (product) => {
    if (selectedProduct) {
      await dispatch(editProduct(product));
    } else {
      await dispatch(addProduct(product));
    }

    await dispatch(fetchProducts());
    setModalOpen(false);
  };

  const confirmDelete = async () => {
    await dispatch(deleteProduct(selectedProduct.id));
    await dispatch(fetchProducts());
    setDeleteModalOpen(false);
  };

  return (
    <Box className="products-page">
      <Header />

      <Box className="products-top">
        <Button
          variant="contained"
          color="success"
          startIcon={<Preview />}
          onClick={() => navigate('/preview')}
        >
          Preview
        </Button>

        <Button
          variant="contained"
          color="success"
          startIcon={<Add />}
          onClick={openAddModal}
        >
          Add product
        </Button>
      </Box>

      <Typography variant="h3" className="page-title">
        Products
      </Typography>

      {loading ? (
        <Typography align="center">Loading...</Typography>
      ) : (
        <Paper className="table-wrapper">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Quantity</TableCell>
                <TableCell>Price ₴</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {items.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.id}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>{product.quantity}</TableCell>
                  <TableCell>{product.price}</TableCell>
                  <TableCell>
                    <IconButton onClick={() => openEditModal(product)}>
                      <Edit />
                    </IconButton>

                    <IconButton onClick={() => openDeleteModal(product)}>
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      )}

      <ProductModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={submitProduct}
        product={selectedProduct}
      />

      <DeleteModal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onDelete={confirmDelete}
      />
    </Box>
  );
}

export default ProductPage;