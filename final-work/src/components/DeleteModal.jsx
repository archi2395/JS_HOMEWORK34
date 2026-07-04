import { Box, Button, Modal, Typography } from '@mui/material';

function DeleteModal({ open, onClose, onDelete }) {
  return (
    <Modal open={open} onClose={onClose}>
      <Box className="delete-modal">
        <Typography className="delete-title">
          Are you sure you want to delete this product?
        </Typography>

        <Box className="modal-buttons">
          <Button variant="contained" color="inherit" onClick={onClose}>
            Cancel
          </Button>

          <Button variant="contained" color="error" onClick={onDelete}>
            Delete
          </Button>
        </Box>
      </Box>
    </Modal>
  );
}

export default DeleteModal;