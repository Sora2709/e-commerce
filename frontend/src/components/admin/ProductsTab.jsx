import React, { useState, useMemo, useCallback } from 'react'
import PropTypes from 'prop-types'
import EmptyState from './EmptyState'
import { icons } from './adminIcons'

const ProductsTab = ({
  products,
  loading,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  formatCurrency,
  onRefresh,
  setActiveTab
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [sortBy, setSortBy] = useState('newest')

  // Memoized categories
  const categories = useMemo(() => 
    ['all', ...new Set(products.map(p => p.category).filter(Boolean))]
  , [products])

  // Process image URLs to ensure HTTPS
  const processImageUrl = useCallback((url) => {
    if (!url || typeof url !== 'string') {
      return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop'
    }

    // Already HTTPS
    if (url.startsWith('https://')) {
      return url
    }

    // Convert HTTP to HTTPS
    if (url.startsWith('http://')) {
      return url.replace('http://', 'https://')
    }

    // Handle relative paths
    if (url.startsWith('/uploads/')) {
      const baseUrl = 'https://e-commerce-backend-sehq.onrender.com'
      return `${baseUrl}${url}`
    }

    return url
  }, [])

  // Memoized filtered and sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter(product => {
        const searchLower = searchTerm.toLowerCase()
        return (
          product.name?.toLowerCase().includes(searchLower) ||
          product.description?.toLowerCase().includes(searchLower) ||
          product.category?.toLowerCase().includes(searchLower)
        )
      })
      .filter(product => 
        filterCategory === 'all' || product.category === filterCategory
      )
      .sort((a, b) => {
        switch(sortBy) {
          case 'newest': 
            return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
          case 'oldest': 
            return new Date(a.createdAt || 0) - new Date(b.createdAt || 0)
          case 'price-high': 
            return (b.price || 0) - (a.price || 0)
          case 'price-low': 
            return (a.price || 0) - (b.price || 0)
          case 'stock-low': 
            return (a.stock || 0) - (b.stock || 0)
          default: 
            return 0
        }
      })
      .map(product => ({
        ...product,
        processedImage: processImageUrl(product.images?.[0])
      }))
  }, [products, searchTerm, filterCategory, sortBy, processImageUrl])

  // Stock badge styling
  const getStockBadgeColor = useCallback((stock) => {
    const stockValue = stock || 0
    if (stockValue === 0) return 'bg-gradient-to-r from-red-50 to-red-100 text-red-700 border-red-200'
    if (stockValue <= 10) return 'bg-gradient-to-r from-amber-50 to-yellow-100 text-amber-700 border-amber-200'
    return 'bg-gradient-to-r from-emerald-50 to-green-100 text-emerald-700 border-emerald-200'
  }, [])

  const getStockBadgeText = useCallback((stock) => {
    const stockValue = stock || 0
    if (stockValue === 0) return 'Out of Stock'
    if (stockValue <= 10) return `Low Stock (${stockValue})`
    return `In Stock (${stockValue})`
  }, [])

  // Calculate stats - memoized
  const stats = useMemo(() => {
    const totalProducts = products.length
    const outOfStock = products.filter(p => (p.stock || 0) === 0).length
    const lowStock = products.filter(p => (p.stock || 0) > 0 && (p.stock || 0) <= 10).length
    const totalValue = products.reduce((sum, p) => sum + ((p.price || 0) * (p.stock || 0)), 0)
    const avgPrice = totalProducts > 0 ? products.reduce((sum, p) => sum + (p.price || 0), 0) / totalProducts : 0

    return {
      totalProducts,
      outOfStock,
      lowStock,
      totalValue,
      avgPrice,
      needAttention: totalProducts > 0 ? ((outOfStock + lowStock) / totalProducts * 100) : 0
    }
  }, [products])

  // Stats Cards
  const statCards = useMemo(() => [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      change: `${stats.needAttention.toFixed(0)}% need attention`,
      isPositive: (stats.outOfStock + stats.lowStock) === 0,
      icon: icons.products,
      color: 'from-blue-500 to-blue-600',
      trendColor: 'text-blue-500',
      onClick: () => {}
    },
    {
      title: 'Low Stock',
      value: stats.lowStock,
      change: stats.totalProducts > 0 ? `${((stats.lowStock / stats.totalProducts) * 100).toFixed(0)}% of total` : '0%',
      isPositive: stats.lowStock === 0,
      icon: icons.alert,
      color: 'from-amber-500 to-amber-600',
      trendColor: 'text-amber-500',
      onClick: () => setSortBy('stock-low')
    },
    {
      title: 'Out of Stock',
      value: stats.outOfStock,
      change: stats.totalProducts > 0 ? `${((stats.outOfStock / stats.totalProducts) * 100).toFixed(0)}% of total` : '0%',
      isPositive: stats.outOfStock === 0,
      icon: icons.error,
      color: 'from-red-500 to-red-600',
      trendColor: 'text-red-500',
      onClick: () => setSortBy('stock-low')
    },
    {
      title: 'Inventory Value',
      value: formatCurrency(stats.totalValue),
      change: `Avg: ${formatCurrency(stats.avgPrice)}`,
      isPositive: stats.totalValue > 0,
      icon: icons.money,
      color: 'from-emerald-500 to-emerald-600',
      trendColor: 'text-emerald-500',
      onClick: () => setActiveTab('analytics')
    }
  ], [stats, formatCurrency, setActiveTab])

  // Stock overview data
  const stockOverview = useMemo(() => [
    {
      status: 'in-stock',
      count: products.filter(p => (p.stock || 0) > 10).length,
      color: 'from-emerald-500 to-green-500',
      label: 'In Stock'
    },
    {
      status: 'low-stock',
      count: stats.lowStock,
      color: 'from-amber-500 to-yellow-500',
      label: 'Low Stock'
    },
    {
      status: 'out-of-stock',
      count: stats.outOfStock,
      color: 'from-red-500 to-pink-500',
      label: 'Out of Stock'
    }
  ], [products, stats.lowStock, stats.outOfStock])

  // Handle image error
  const handleImageError = useCallback((e) => {
    e.target.src = 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop'
  }, [])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Products Management</h1>
            <p className="text-emerald-100 mt-1">Manage your product catalog efficiently</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-2">
            <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
              {stats.totalProducts} Products
            </div>
            <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm flex items-center">
              <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
              Live Inventory
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div
            key={index}
            onClick={stat.onClick}
            className="group relative overflow-hidden bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 cursor-pointer hover:border-transparent"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
            
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {stat.icon}
                </div>
              </div>
              <div className="flex items-center">
                <div className={`flex items-center ${stat.trendColor}`}>
                  <span className="text-sm font-medium">{stat.change}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Product Catalog</h3>
            <p className="text-sm text-gray-600 mt-1">Browse and manage your products</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={onRefresh}
              disabled={loading}
              className="px-4 py-2.5 bg-gradient-to-r from-gray-50 to-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 hover:shadow-sm transition-all duration-200 flex items-center space-x-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className={`w-4 h-4 text-gray-500 group-hover:text-gray-700 transition-colors duration-200 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
              <span className="font-medium">{loading ? 'Refreshing...' : 'Refresh'}</span>
            </button>
            <button
              onClick={onAddProduct}
              className="px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-lg hover:from-emerald-700 hover:to-green-700 hover:shadow-md transition-all duration-200 flex items-center space-x-2 group"
            >
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              <span className="font-medium">Add Product</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Products</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-400 transition-colors duration-200"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Category</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-400 transition-colors duration-200"
            >
              <option value="all">All Categories</option>
              {categories.filter(c => c !== 'all').map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-400 transition-colors duration-200"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="price-high">Price: High to Low</option>
              <option value="price-low">Price: Low to High</option>
              <option value="stock-low">Stock: Low to High</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        {filteredProducts.length === 0 ? (
          <EmptyState
            icon={icons.emptyStates.products}
            title={searchTerm || filterCategory !== 'all' ? "No matching products found" : "No products yet"}
            description={searchTerm 
              ? "Try adjusting your search criteria"
              : filterCategory !== 'all'
                ? `No products in category "${filterCategory}"`
                : "Get started by adding your first product to the catalog."
            }
            action={
              (searchTerm || filterCategory !== 'all') ? (
                <button
                  onClick={() => {
                    setSearchTerm('')
                    setFilterCategory('all')
                  }}
                  className="mt-4 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
                >
                  Clear Filters
                </button>
              ) : (
                <button
                  onClick={onAddProduct}
                  className="mt-4 px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-lg hover:from-emerald-700 hover:to-green-700 hover:shadow-md transition-all duration-200 flex items-center space-x-2 group"
                >
                  <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                  <span>Add Your First Product</span>
                </button>
              )
            }
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredProducts.map((product) => (
                    <tr key={product._id} className="hover:bg-gray-50 transition-colors duration-200 group">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="relative">
                            <img
                              className="h-12 w-12 rounded-xl object-cover border border-gray-200 group-hover:scale-105 transition-transform duration-200"
                              src={product.processedImage}
                              alt={product.name}
                              onError={handleImageError}
                              loading="lazy"
                            />
                            {product.stock === 0 && (
                              <div className="absolute inset-0 bg-red-500/20 rounded-xl border border-red-300"></div>
                            )}
                          </div>
                          <div className="ml-4">
                            <div className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                              {product.name}
                            </div>
                            <div className="text-sm text-gray-500 truncate max-w-xs mt-0.5">
                              {product.description}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold rounded-full bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 border border-blue-200 group-hover:border-blue-300 transition-colors duration-200">
                          {product.category || 'Uncategorized'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="font-bold text-gray-900 group-hover:scale-105 transition-transform duration-200 inline-block">
                            {formatCurrency(product.price)}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{product.stock}</div>
                        <div className="h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden w-20">
                          <div 
                            className={`h-full ${
                              product.stock === 0 ? 'bg-red-500' :
                              product.stock <= 10 ? 'bg-amber-500' :
                              'bg-emerald-500'
                            } rounded-full transition-all duration-500`}
                            style={{ width: `${Math.min(100, (product.stock / 100) * 100)}%` }}
                          ></div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center justify-center px-3 py-1.5 text-xs font-semibold rounded-full border ${getStockBadgeColor(product.stock)} group-hover:shadow-sm transition-all duration-200`}>
                          {getStockBadgeText(product.stock)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => onEditProduct(product)}
                            className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-200 group/action"
                            title="Edit Product"
                          >
                            <svg className="w-4 h-4 group-hover/action:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                            </svg>
                          </button>
                          <button
                            onClick={() => onDeleteProduct(product._id, product.name)}
                            className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200 group/action"
                            title="Delete Product"
                          >
                            <svg className="w-4 h-4 group-hover/action:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary Footer */}
            <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-t border-gray-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-sm text-gray-600">
                  Showing <span className="font-semibold text-gray-900">{filteredProducts.length}</span> of{' '}
                  <span className="font-semibold text-gray-900">{products.length}</span> products
                  {(searchTerm || filterCategory !== 'all') && (
                    <span className="ml-2 text-blue-600 text-xs bg-blue-50 px-2 py-1 rounded-full">
                      {searchTerm ? `Search: "${searchTerm}"` : `Filter: ${filterCategory}`}
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => console.log('Previous page')}
                    className="px-3 py-1.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 hover:shadow-sm transition-all duration-200 text-sm"
                  >
                    Previous
                  </button>
                  <span className="text-sm text-gray-600">Page 1 of 1</span>
                  <button
                    onClick={() => console.log('Next page')}
                    className="px-3 py-1.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 hover:shadow-sm transition-all duration-200 text-sm"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Stock Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Stock Overview</h3>
          <div className="space-y-4">
            {stockOverview.map((item) => {
              const percentage = stats.totalProducts > 0 ? (item.count / stats.totalProducts) * 100 : 0
              
              return (
                <div key={item.status} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${item.color}`}></div>
                      <span className="text-sm text-gray-600">{item.label}</span>
                    </div>
                    <div className="text-sm font-medium text-gray-900">
                      {item.count} ({percentage.toFixed(0)}%)
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-200">
          <div className="flex flex-col h-full">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <p className="text-sm text-gray-600 mb-6">Manage your inventory with these quick actions</p>
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={onAddProduct}
                  className="p-4 bg-white rounded-xl border border-emerald-200 hover:border-emerald-300 hover:shadow-sm transition-all duration-200 group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-emerald-100 rounded-lg">
                      <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700">Add Product</span>
                  </div>
                </button>
                <button
                  onClick={() => setSortBy('stock-low')}
                  className="p-4 bg-white rounded-xl border border-amber-200 hover:border-amber-300 hover:shadow-sm transition-all duration-200 group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-amber-100 rounded-lg">
                      <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700">View Low Stock</span>
                  </div>
                </button>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-emerald-200">
              <div className="text-sm text-gray-600">
                <span className="font-medium">Need help?</span> Check our inventory management guide
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

ProductsTab.propTypes = {
  products: PropTypes.array.isRequired,
  loading: PropTypes.bool,
  onAddProduct: PropTypes.func.isRequired,
  onEditProduct: PropTypes.func.isRequired,
  onDeleteProduct: PropTypes.func.isRequired,
  formatCurrency: PropTypes.func.isRequired,
  onRefresh: PropTypes.func.isRequired,
  setActiveTab: PropTypes.func.isRequired
}

export default React.memo(ProductsTab)