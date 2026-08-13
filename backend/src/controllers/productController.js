import { productService } from '../services/productService.js';
import { asyncHandler, AppError } from '../middlewares/errorMiddleware.js';

/**
 * Product Controller - Handles HTTP requests for products
 */
export const productController = {
  /**
   * GET /api/products - Get all products
   */
  getAllProducts: asyncHandler(async (req, res) => {
    const { search, category } = req.query;
    
    const products = await productService.getAllProducts({ search, category });
    
    res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  }),

  /**
   * GET /api/products/:id - Get a single product
   */
  getProductById: asyncHandler(async (req, res) => {
    const { id } = req.params;
    
    const product = await productService.getProductById(id);
    
    if (!product) {
      throw new AppError('Product not found', 404);
    }
    
    res.status(200).json({
      success: true,
      data: product
    });
  }),

  /**
   * POST /api/products - Create a new product
   */
  createProduct: asyncHandler(async (req, res) => {
    const product = await productService.createProduct(req.body);
    
    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  }),

  /**
   * PUT /api/products/:id - Update a product
   */
  updateProduct: asyncHandler(async (req, res) => {
    const { id } = req.params;
    
    // Check if product exists
    const existingProduct = await productService.getProductById(id);
    if (!existingProduct) {
      throw new AppError('Product not found', 404);
    }
    
    const product = await productService.updateProduct(id, req.body);
    
    res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: product
    });
  }),

  /**
   * DELETE /api/products/:id - Delete a product
   */
  deleteProduct: asyncHandler(async (req, res) => {
    const { id } = req.params;
    
    // Check if product exists
    const existingProduct = await productService.getProductById(id);
    if (!existingProduct) {
      throw new AppError('Product not found', 404);
    }
    
    await productService.deleteProduct(id);
    
    res.status(200).json({
      success: true,
      message: 'Product deleted successfully'
    });
  }),

  /**
   * GET /api/products/stats/dashboard - Get dashboard statistics
   */
  getDashboardStats: asyncHandler(async (req, res) => {
    const stats = await productService.getDashboardStats();
    
    res.status(200).json({
      success: true,
      data: stats
    });
  }),

  /**
   * GET /api/products/categories - Get all categories
   */
  getAllCategories: asyncHandler(async (req, res) => {
    const categories = await productService.getAllCategories();
    
    res.status(200).json({
      success: true,
      data: categories
    });
  })
};

export default productController;