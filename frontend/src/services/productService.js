import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'An error occurred';
    return Promise.reject(new Error(message));
  }
);

export const productService = {
  /**
   * Get all products with optional filters
   */
  async getProducts(params = {}) {
    const response = await api.get('/products', { params });
    return response.data;
  },

  /**
   * Get a single product by ID
   */
  async getProduct(id) {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  /**
   * Create a new product
   */
  async createProduct(data) {
    const response = await api.post('/products', data);
    return response.data;
  },

  /**
   * Update an existing product
   */
  async updateProduct(id, data) {
    const response = await api.put(`/products/${id}`, data);
    return response.data;
  },

  /**
   * Delete a product
   */
  async deleteProduct(id) {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },

  /**
   * Get dashboard statistics
   */
  async getDashboardStats() {
    const response = await api.get('/products/stats/dashboard');
    return response.data;
  },

  /**
   * Get all categories
   */
  async getCategories() {
    const response = await api.get('/products/categories');
    return response.data;
  }
};

export default productService;