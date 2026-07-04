import {
  Box,
  Button,
  Modal,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';

function ProductModal({ open, onClose, onSubmit, product }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const isEdit = Boolean(product);

  useEffect(() => {
    if (product) {
      reset(product);
    } else {
      reset({
        category: '',
        name: '',
        quantity: '',
        price: '',
        photo: '',
        description: '',
      });
    }
  }, [product, reset, open]);

  const submitForm = (data) => {
    const newProduct = {
      ...data,
      quantity: Number(data.quantity),
      price: Number(data.price),
    };

    if (isEdit) {
      newProduct.id = product.id;
    } else {
     newProduct.id = String(Date.now());
    }

    onSubmit(newProduct);
    reset();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box className="modal-box">
        <Typography variant="h6" className="modal-title">
          {isEdit ? 'Edit product' : 'Add product'}
        </Typography>

        <form onSubmit={handleSubmit(submitForm)} className="modal-form">
          <TextField
            label="Category"
            size="small"
            {...register('category', { required: true })}
            error={Boolean(errors.category)}
            helperText={errors.category && 'Category is required'}
          />

          <TextField
            label="Name"
            size="small"
            {...register('name', { required: true })}
            error={Boolean(errors.name)}
            helperText={errors.name && 'Name is required'}
          />

          <TextField
            label="Quantity"
            size="small"
            type="number"
            {...register('quantity', { required: true })}
            error={Boolean(errors.quantity)}
            helperText={errors.quantity && 'Quantity is required'}
          />

          <TextField
            label="Price"
            size="small"
            type="number"
            {...register('price', { required: true })}
            error={Boolean(errors.price)}
            helperText={errors.price && 'Price is required'}
          />

          <TextField
            label="Photo URL"
            size="small"
            {...register('photo', { required: true })}
            error={Boolean(errors.photo)}
            helperText={errors.photo && 'Photo is required'}
          />

          <TextField
            label="Description"
            multiline
            rows={4}
            {...register('description')}
          />

          <Box className="modal-buttons">
            <Button variant="contained" color="inherit" onClick={onClose}>
              Cancel
            </Button>

            <Button type="submit" variant="contained" color="success">
              Submit
            </Button>
          </Box>
        </form>
      </Box>
    </Modal>
  );
}

export default ProductModal;