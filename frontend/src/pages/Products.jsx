import { useState } from 'react';
import { Plus, Search, Filter, Package } from 'lucide-react';
import { toast } from 'react-toastify';
import useProducts from '../hooks/useProducts';
import ProductTable from '../components/ProductTable';
import ProductModal from '../components/ProductModal';
import ConfirmModal from '../components/ConfirmModal';

const Products = () => {
  const {
    products,
    loading,
    error,
    search,
    setSearch,
    categoryFilter,
    setCategoryFilter,
    categories,
    createProduct,
    updateProduct,
    deleteProduct,
    getProduct,
    fetchProducts
  } = useProducts();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  // Open create modal
  const handleCreateClick = () => {
    setSelectedProduct(null);
    setModalMode('create');
    setModalOpen(true);
  };

  // Open view modal
  const handleView = async (product) => {
    try {
      const fullProduct = await getProduct(product.id);
      setSelectedProduct(fullProduct);
      setModalMode('view');
      setModalOpen(true);
    } catch (err) {
      toast.error('Failed to load product details');
    }
  };

  // Open edit modal
  const handleEdit = (product) => {
    setSelectedProduct(product);
    setModalMode('edit');
    setModalOpen(true);
  };

  // Open delete confirmation
  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setConfirmModalOpen(true);
  };

  // Handle form submit
  const handleSubmit = async (formData) => {
    setFormLoading(true);
    try {
      if (modalMode === 'create') {
        await createProduct(formData);
        toast.success('Product created successfully!');
      } else {
        await updateProduct(selectedProduct.id, formData);
        toast.success('Product updated successfully!');
      }
      setModalOpen(false);
      setSelectedProduct(null);
    } catch (err) {
      toast.error(err.message || 'Failed to save product');
    } finally {
      setFormLoading(false);
    }
  };

  // Handle delete confirmation
  const handleConfirmDelete = async () => {
    if (!productToDelete) return;
    
    setFormLoading(true);
    try {
      await deleteProduct(productToDelete.id);
      toast.success('Product deleted successfully!');
      setConfirmModalOpen(false);
      setProductToDelete(null);
    } catch (err) {
      toast.error(err.message || 'Failed to delete product');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Products</h2>
          <p className="text-gray-500 mt-1">Manage your product inventory</p>
        </div>
        <button
          onClick={handleCreateClick}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium shadow-sm"
        >
          <Plus size={20} />
          <span>Add Product</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-colors"
          />
        </div>

        {/* Category Filter */}
        <div className="relative">
          <Filter size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="pl-10 pr-8 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-100 transition-colors appearance-none cursor-pointer min-w-[180px]"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center justify-between">
          <p className="text-red-600">{error}</p>
          <button
            onClick={fetchProducts}
            className="text-sm text-red-600 hover:text-red-700 font-medium"
          >
            Retry
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && products.length === 0 && (
        <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package size={32} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">No products found</h3>
          <p className="text-gray-500 mb-6">
            {search || categoryFilter 
              ? 'Try adjusting your search or filter criteria'
              : 'Create your first product to get started.'
            }
          </p>
          {!search && !categoryFilter && (
            <button
              onClick={handleCreateClick}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              <Plus size={20} />
              <span>Add Product</span>
            </button>
          )}
        </div>
      )}

      {/* Product Table */}
      <ProductTable
        products={products}
        loading={loading}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDeleteClick}
      />

      {/* Product Modal */}
      <ProductModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedProduct(null);
        }}
        product={selectedProduct}
        mode={modalMode}
        onSubmit={handleSubmit}
        loading={formLoading}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={confirmModalOpen}
        onClose={() => {
          setConfirmModalOpen(false);
          setProductToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Product"
        message={`Do you really want to delete "${productToDelete?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        loading={formLoading}
      />
    </div>
  );
};

export default Products;