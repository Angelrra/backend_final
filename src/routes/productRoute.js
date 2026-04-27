import express from 'express';
import { createProduct, getProducts, getProductById, updateProduct, deleteProduct } from '../controllers/productController.js';
import { protect } from '../middleware/verifyToken.js';
import upload from '../middleware/multerConfig.js';

const router = express.Router();

router.route('/')
    .get(getProducts)
    .post(protect, upload.single('image'), createProduct);

router.route('/:id')
    .get(getProductById)
    .put(protect, upload.single('image'), updateProduct)
    .delete(protect, deleteProduct);

export default router;
