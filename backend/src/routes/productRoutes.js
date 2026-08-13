import express from 'express';
import { productController } from '../controllers/productController.js';
import {
  createProductValidation,
  updateProductValidation,
  getProductValidation,
  deleteProductValidation,
  validate
} from '../validators/productValidator.js';

const router = express.Router();

// Routes for /api/products

/**
 * GET /api/products
 * Get all products with optional search and category filter
 */
router.get('/', productController.getAllProducts);

/**
 * GET /api/products/categories
 * Get all unique categories
 */
router.get('/categories', productController.getAllCategories);

/**
 * GET /api/products/stats/dashboard
 * Get dashboard statistics
 */
router.get('/stats/dashboard', productController.getDashboardStats);

/**
 * GET /api/products/:id
 * Get a single product by ID
 */
router.get('/:id', getProductValidation, validate, productController.getProductById);

/**
 * POST /api/products
 * Create a new product
 */
router.post('/', createProductValidation, validate, productController.createProduct);

/**
 * PUT /api/products/:id
 * Update an existing product
 */
router.put('/:id', updateProductValidation, validate, productController.updateProduct);

/**
 * DELETE /api/products/:id
 * Delete a product
 */
router.delete('/:id', deleteProductValidation, validate, productController.deleteProduct);

export default router;