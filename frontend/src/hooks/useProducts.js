import { useState, useEffect, useCallback } from 'react';
import { productService } from '../services/productService';

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [categories, setCategories] = useState([]);

  // Fetch products with filters
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = {};
      if (search) params.search = search;
      if (categoryFilter) params.category = categoryFilter;
      
      const response = await productService.getProducts(params);
      setProducts(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [search, categoryFilter]);

  // Fetch categories
  const fetchCategories = useCallback(async () => {
    try {
      const response = await productService.getCategories();
      setCategories(response.data);
    } catch (err) {
      console.error('Failed to fetch categories:', err);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, [fetchProducts, fetchCategories]);

  // Refetch when filters change
  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      fetchProducts();
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [search, categoryFilter, fetchProducts]);

  // Create product
  const createProduct = async (data) => {
    const response = await productService.createProduct(data);
    await fetchProducts();
    return response;
  };

  // Update product
  const updateProduct = async (id, data) => {
    const response = await productService.updateProduct(id, data);
    await fetchProducts();
    return response;
  };

  // Delete product
  const deleteProduct = async (id) => {
    const response = await productService.deleteProduct(id);
    await fetchProducts();
    return response;
  };

  // Get single product
  const getProduct = async (id) => {
    const response = await productService.getProduct(id);
    return response.data;
  };

  return {
    products,
    loading,
    error,
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    categories,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    getProduct
  };
};

export default useProducts;