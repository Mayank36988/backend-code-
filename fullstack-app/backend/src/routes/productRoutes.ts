import { Router } from 'express';
import {
  getAllProducts,
  getProductById,
  getUserProducts,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/productController';
import { authMiddleware } from '../middleware/auth';

const router = Router();

router.get('/', authMiddleware, getAllProducts);
router.get('/my-products', authMiddleware, getUserProducts);
router.get('/:id', authMiddleware, getProductById);
router.post('/', authMiddleware, createProduct);
router.put('/:id', authMiddleware, updateProduct);
router.delete('/:id', authMiddleware, deleteProduct);

export default router;
