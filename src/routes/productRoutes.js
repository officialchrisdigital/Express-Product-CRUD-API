import { Router } from 'express';
import {
  handleCreateProduct,
  handleDeleteProduct,
  handleGetAllProducts,
  handleGetProductById,
  handleUpdateProduct,
} from '../controllers/productController.js';

const router = Router();

router.post('/', handleCreateProduct);
router.get('/', handleGetAllProducts);
router.get('/:id', handleGetProductById);
router.put('/:id', handleUpdateProduct);
router.delete('/:id', handleDeleteProduct);

export default router;
