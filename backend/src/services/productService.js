import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Product Service - Handles all database operations for products
 */
export const productService = {
  /**
   * Get all products with optional filtering
   * @param {Object} options - Filter options
   * @param {string} options.search - Search by name or category
   * @param {string} options.category - Filter by category
   * @returns {Promise<Array>} List of products
   */
  async getAllProducts(options = {}) {
    const { search, category } = options;
    
    const where = {};
    
    // Search filter - name or category
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { category: { contains: search, mode: 'insensitive' } }
      ];
    }
    
    // Category filter
    if (category) {
      where.category = { equals: category, mode: 'insensitive' };
    }
    
    return await prisma.product.findMany({
      where,
      orderBy: { createdAt: 'desc' }
    });
  },

  /**
   * Get a product by ID
   * @param {number} id - Product ID
   * @returns {Promise<Object|null>} Product object or null
   */
  async getProductById(id) {
    return await prisma.product.findUnique({
      where: { id: parseInt(id) }
    });
  },

  /**
   * Create a new product
   * @param {Object} data - Product data
   * @returns {Promise<Object>} Created product
   */
  async createProduct(data) {
    return await prisma.product.create({
      data: {
        name: data.name,
        description: data.description || null,
        price: parseFloat(data.price),
        quantity: parseInt(data.quantity),
        category: data.category
      }
    });
  },

  /**
   * Update an existing product
   * @param {number} id - Product ID
   * @param {Object} data - Product data to update
   * @returns {Promise<Object>} Updated product
   */
  async updateProduct(id, data) {
    const updateData = {};
    
    if (data.name !== undefined) updateData.name = data.name;
    if (data.description !== undefined) updateData.description = data.description || null;
    if (data.price !== undefined) updateData.price = parseFloat(data.price);
    if (data.quantity !== undefined) updateData.quantity = parseInt(data.quantity);
    if (data.category !== undefined) updateData.category = data.category;
    
    return await prisma.product.update({
      where: { id: parseInt(id) },
      data: updateData
    });
  },

  /**
   * Delete a product
   * @param {number} id - Product ID
   * @returns {Promise<Object>} Deleted product
   */
  async deleteProduct(id) {
    return await prisma.product.delete({
      where: { id: parseInt(id) }
    });
  },

  /**
   * Get dashboard statistics
   * @returns {Promise<Object>} Statistics object
   */
  async getDashboardStats() {
    const products = await prisma.product.findMany({
      select: {
        price: true,
        quantity: true,
        category: true
      }
    });

    const totalProducts = products.length;
    const totalCategories = [...new Set(products.map(p => p.category))].length;
    const totalQuantity = products.reduce((sum, p) => sum + p.quantity, 0);
    const totalStockValue = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);

    return {
      totalProducts,
      totalCategories,
      totalQuantity,
      totalStockValue
    };
  },

  /**
   * Get all unique categories
   * @returns {Promise<Array>} List of unique categories
   */
  async getAllCategories() {
    const products = await prisma.product.findMany({
      select: { category: true },
      distinct: ['category']
    });
    return products.map(p => p.category);
  }
};

export default productService;