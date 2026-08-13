import { Package, Tags, Box, DollarSign, TrendingUp, RefreshCw } from 'lucide-react';
import useDashboardStats from '../hooks/useDashboardStats';

const StatCard = ({ icon: Icon, label, value, color, subtext }) => (
  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{label}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
        {subtext && (
          <p className="text-xs text-gray-400 mt-1">{subtext}</p>
        )}
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const { stats, loading, error, refetch } = useDashboardStats();

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="text-red-500 mb-4">{error}</div>
        <button
          onClick={refetch}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Welcome back!</h2>
          <p className="text-gray-500 mt-1">Here's what's happening with your products today.</p>
        </div>
        <button
          onClick={refetch}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          title="Refresh"
        >
          <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={Package}
          label="Total Products"
          value={loading ? '...' : formatNumber(stats.totalProducts)}
          color="bg-primary-500"
          subtext="Active products in catalog"
        />
        <StatCard
          icon={Tags}
          label="Categories"
          value={loading ? '...' : formatNumber(stats.totalCategories)}
          color="bg-emerald-500"
          subtext="Product categories"
        />
        <StatCard
          icon={Box}
          label="Total Stock"
          value={loading ? '...' : formatNumber(stats.totalQuantity)}
          color="bg-amber-500"
          subtext="Units in warehouse"
        />
        <StatCard
          icon={DollarSign}
          label="Stock Value"
          value={loading ? '...' : formatCurrency(stats.totalStockValue)}
          color="bg-violet-500"
          subtext="Total inventory value"
        />
      </div>

      {/* Quick Chart Section */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={20} className="text-primary-600" />
          <h3 className="text-lg font-semibold text-gray-800">Overview</h3>
        </div>
        <div className="h-48 flex items-end justify-around gap-2">
          {[40, 65, 45, 80, 55, 70, 90].map((height, index) => (
            <div key={index} className="flex flex-col items-center gap-2 flex-1">
              <div
                className="w-full bg-primary-100 rounded-t-lg relative overflow-hidden"
                style={{ height: `${height}%` }}
              >
                <div
                  className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary-500 to-primary-400 rounded-t-lg transition-all duration-500"
                  style={{ height: '100%' }}
                />
              </div>
              <span className="text-xs text-gray-400">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
              </span>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-gray-400 mt-4">
          Weekly activity overview (demo visualization)
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl p-6 text-white">
          <h3 className="text-lg font-semibold mb-2">Manage Products</h3>
          <p className="text-primary-100 text-sm mb-4">
            View, edit, and manage your product inventory.
          </p>
          <a
            href="/products"
            className="inline-block px-4 py-2 bg-white text-primary-600 rounded-lg text-sm font-medium hover:bg-primary-50 transition-colors"
          >
            View Products →
          </a>
        </div>
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white">
          <h3 className="text-lg font-semibold mb-2">Add New Product</h3>
          <p className="text-emerald-100 text-sm mb-4">
            Create a new product in your inventory.
          </p>
          <a
            href="/products"
            className="inline-block px-4 py-2 bg-white text-emerald-600 rounded-lg text-sm font-medium hover:bg-emerald-50 transition-colors"
          >
            Add Product →
          </a>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;