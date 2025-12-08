import React, { useState } from 'react'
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
  const [filterSize, setFilterSize] = useState('all')
  const [filterColor, setFilterColor] = useState('all')
  const [sortBy, setSortBy] = useState('newest')

  // Extract unique values for filters
  const categories = ['all', ...new Set(products.map(p => p.category).filter(Boolean))]
  const sizes = ['all', ...new Set(products.flatMap(p => p.sizes || []).filter(Boolean))]
  const colors = ['all', ...new Set(products.flatMap(p => p.colors || []).filter(Boolean))]

  const filteredProducts = products
    .filter(product => 
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand?.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(product => filterCategory === 'all' || product.category === filterCategory)
    .filter(product => filterSize === 'all' || (product.sizes && product.sizes.includes(filterSize)))
    .filter(product => filterColor === 'all' || (product.colors && product.colors.includes(filterColor)))
    .sort((a, b) => {
      switch(sortBy) {
        case 'newest': return new Date(b.createdAt) - new Date(a.createdAt)
        case 'oldest': return new Date(a.createdAt) - new Date(b.createdAt)
        case 'price-high': return b.price - a.price
        case 'price-low': return a.price - b.price
        case 'stock-low': return a.totalStock - b.totalStock
        case 'popular': return (b.salesCount || 0) - (a.salesCount || 0)
        default: return 0
      }
    })

  const getStockBadgeColor = (stock) => {
    if (stock === 0) return 'bg-gradient-to-r from-red-50 to-red-100 text-red-700 border-red-200'
    if (stock <= 5) return 'bg-gradient-to-r from-amber-50 to-yellow-100 text-amber-700 border-amber-200'
    return 'bg-gradient-to-r from-emerald-50 to-green-100 text-emerald-700 border-emerald-200'
  }

  const getStockBadgeText = (stock) => {
    if (stock === 0) return 'Out of Stock'
    if (stock <= 5) return `Low Stock (${stock})`
    return `In Stock (${stock})`
  }

  const getSizeBadge = (size) => {
    const sizeColors = {
      'XS': 'bg-blue-100 text-blue-700 border-blue-200',
      'S': 'bg-green-100 text-green-700 border-green-200',
      'M': 'bg-yellow-100 text-yellow-700 border-yellow-200',
      'L': 'bg-orange-100 text-orange-700 border-orange-200',
      'XL': 'bg-red-100 text-red-700 border-red-200',
      'XXL': 'bg-purple-100 text-purple-700 border-purple-200'
    }
    return sizeColors[size] || 'bg-gray-100 text-gray-700 border-gray-200'
  }

  // Calculate stats for clothing
  const totalProducts = products.length
  const outOfStock = products.filter(p => p.totalStock === 0).length
  const lowStock = products.filter(p => p.totalStock > 0 && p.totalStock <= 5).length
  const totalValue = products.reduce((sum, p) => sum + (p.price * p.totalStock), 0)
  const avgPrice = totalProducts > 0 ? products.reduce((sum, p) => sum + p.price, 0) / totalProducts : 0
  const totalSales = products.reduce((sum, p) => sum + (p.salesCount || 0), 0)

  // Stats Cards for clothing store
  const statCards = [
    {
      title: 'Total Products',
      value: totalProducts,
      change: `${categories.length - 1} categories`,
      isPositive: totalProducts > 0,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0" />
        </svg>
      ),
      color: 'from-blue-500 to-blue-600',
      trendColor: 'text-blue-500',
      onClick: () => {}
    },
    {
      title: 'Low Stock',
      value: lowStock,
      change: `${((lowStock / totalProducts) * 100).toFixed(0)}% of inventory`,
      isPositive: lowStock === 0,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
        </svg>
      ),
      color: 'from-amber-500 to-amber-600',
      trendColor: 'text-amber-500',
      onClick: () => setSortBy('stock-low')
    },
    {
      title: 'Total Sales',
      value: totalSales,
      change: `${products.length > 0 ? (totalSales / products.length).toFixed(1) : 0} avg per item`,
      isPositive: totalSales > 0,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
        </svg>
      ),
      color: 'from-purple-500 to-purple-600',
      trendColor: 'text-purple-500',
      onClick: () => setSortBy('popular')
    },
    {
      title: 'Inventory Value',
      value: formatCurrency(totalValue),
      change: `Avg: ${formatCurrency(avgPrice)}`,
      isPositive: totalValue > 0,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-emerald-500 to-emerald-600',
      trendColor: 'text-emerald-500',
      onClick: () => setActiveTab('analytics')
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Fashion Inventory</h1>
            <p className="text-indigo-100 mt-1">Manage your clothing collection & inventory</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-2">
            <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
              {sizes.length - 1} Sizes
            </div>
            <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm flex items-center">
              <div className="w-2 h-2 bg-cyan-400 rounded-full mr-2 animate-pulse"></div>
              {colors.length - 1} Colors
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
            <h3 className="text-lg font-bold text-gray-900">Fashion Collection</h3>
            <p className="text-sm text-gray-600 mt-1">Browse and manage your clothing items</p>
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
              className="px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 hover:shadow-md transition-all duration-200 flex items-center space-x-2 group"
            >
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              <span className="font-medium">Add Clothing</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Items</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search by name, brand, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 hover:border-gray-400 transition-colors duration-200"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 hover:border-gray-400 transition-colors duration-200"
            >
              <option value="all">All Categories</option>
              {categories.filter(c => c !== 'all').map(category => (
                <option key={category} value={category}>
                  {category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
            <select
              value={filterSize}
              onChange={(e) => setFilterSize(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 hover:border-gray-400 transition-colors duration-200"
            >
              <option value="all">All Sizes</option>
              {sizes.filter(s => s !== 'all').map(size => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
            <select
              value={filterColor}
              onChange={(e) => setFilterColor(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 hover:border-gray-400 transition-colors duration-200"
            >
              <option value="all">All Colors</option>
              {colors.filter(c => c !== 'all').map(color => (
                <option key={color} value={color}>
                  {color.charAt(0).toUpperCase() + color.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 lg:col-span-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 hover:border-gray-400 transition-colors duration-200"
            >
              <option value="newest">New Arrivals</option>
              <option value="popular">Most Popular</option>
              <option value="price-high">Price: High to Low</option>
              <option value="price-low">Price: Low to High</option>
              <option value="stock-low">Stock: Low to High</option>
              <option value="oldest">Oldest Items</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        {filteredProducts.length === 0 ? (
          <EmptyState
            icon={icons.emptyStates.products}
            title={searchTerm || filterCategory !== 'all' ? "No matching items found" : "No clothing items yet"}
            description={searchTerm 
              ? "Try adjusting your search criteria"
              : filterCategory !== 'all'
                ? `No items in category "${filterCategory}"`
                : "Start building your fashion collection by adding your first clothing item."
            }
            action={
              (searchTerm || filterCategory !== 'all') ? (
                <button
                  onClick={() => {
                    setSearchTerm('')
                    setFilterCategory('all')
                    setFilterSize('all')
                    setFilterColor('all')
                  }}
                  className="mt-4 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-800 transition-all duration-200"
                >
                  Clear All Filters
                </button>
              ) : (
                <button
                  onClick={onAddProduct}
                  className="mt-4 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 hover:shadow-md transition-all duration-200 flex items-center space-x-2 group"
                >
                  <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                  <span>Add Your First Clothing Item</span>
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
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size & Color</th>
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
                              className="h-16 w-16 rounded-xl object-cover border border-gray-200 group-hover:scale-105 transition-transform duration-200"
                              src={product.images?.[0] || 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=150&h=150&fit=crop'}
                              alt={product.name}
                            />
                            {product.totalStock === 0 && (
                              <div className="absolute inset-0 bg-red-500/20 rounded-xl border border-red-300"></div>
                            )}
                            {product.salesCount > 50 && (
                              <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                                HOT
                              </div>
                            )}
                          </div>
                          <div className="ml-4">
                            <div className="font-medium text-gray-900 group-hover:text-indigo-600 transition-colors duration-200">
                              {product.name}
                            </div>
                            <div className="text-sm text-gray-500 truncate max-w-xs mt-0.5">
                              {product.brand && <span className="font-semibold">{product.brand} • </span>}
                              {product.description}
                            </div>
                            <div className="text-xs text-gray-400 mt-1">
                              Sales: {product.salesCount || 0}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1.5 text-xs font-semibold rounded-full bg-gradient-to-r from-indigo-50 to-purple-50 text-indigo-700 border border-indigo-200 group-hover:border-indigo-300 transition-colors duration-200">
                          {product.category || 'Uncategorized'}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-2">
                          <div className="flex flex-wrap gap-1">
                            {product.sizes?.slice(0, 3).map(size => (
                              <span 
                                key={size} 
                                className={`px-2 py-1 text-xs font-medium rounded-md border ${getSizeBadge(size)}`}
                              >
                                {size}
                              </span>
                            ))}
                            {product.sizes?.length > 3 && (
                              <span className="px-2 py-1 text-xs font-medium text-gray-500">
                                +{product.sizes.length - 3}
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-gray-600">
                            Colors: {product.colors?.join(', ') || 'N/A'}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          <div className="font-bold text-gray-900 group-hover:scale-105 transition-transform duration-200 inline-block">
                            {formatCurrency(product.price)}
                          </div>
                          {product.originalPrice && product.originalPrice > product.price && (
                            <div className="text-xs text-gray-500 line-through">
                              {formatCurrency(product.originalPrice)}
                              <span className="ml-1 text-red-500 font-medium">
                                -{Math.round((1 - product.price/product.originalPrice) * 100)}%
                              </span>
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{product.totalStock}</div>
                        <div className="h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden w-20">
                          <div 
                            className={`h-full ${
                              product.totalStock === 0 ? 'bg-red-500' :
                              product.totalStock <= 5 ? 'bg-amber-500' :
                              'bg-emerald-500'
                            } rounded-full transition-all duration-500`}
                            style={{ width: `${Math.min(100, (product.totalStock / 50) * 100)}%` }}
                          ></div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center justify-center px-3 py-1.5 text-xs font-semibold rounded-full border ${getStockBadgeColor(product.totalStock)} group-hover:shadow-sm transition-all duration-200`}>
                          {getStockBadgeText(product.totalStock)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => onEditProduct(product)}
                            className="p-2 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 rounded-lg transition-all duration-200 group/action"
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
                  <span className="font-semibold text-gray-900">{products.length}</span> items
                  {(searchTerm || filterCategory !== 'all' || filterSize !== 'all' || filterColor !== 'all') && (
                    <span className="ml-2 text-indigo-600 text-xs bg-indigo-50 px-2 py-1 rounded-full">
                      {[
                        searchTerm && `Search: "${searchTerm}"`,
                        filterCategory !== 'all' && `Category: ${filterCategory}`,
                        filterSize !== 'all' && `Size: ${filterSize}`,
                        filterColor !== 'all' && `Color: ${filterColor}`
                      ].filter(Boolean).join(' • ')}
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

      {/* Fashion Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Size & Stock Distribution</h3>
          <div className="space-y-4">
            {sizes.filter(s => s !== 'all').map(size => {
              const count = products.filter(p => p.sizes?.includes(size)).length
              const totalStock = products
                .filter(p => p.sizes?.includes(size))
                .reduce((sum, p) => sum + (p.stockBySize?.[size] || 0), 0)
              
              return (
                <div key={size} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-md ${getSizeBadge(size)}`}>
                        {size}
                      </span>
                      <span className="text-sm text-gray-600">({count} products)</span>
                    </div>
                    <div className="text-sm font-medium text-gray-900">
                      {totalStock} in stock
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${getSizeBadge(size).split(' ')[0]} rounded-full transition-all duration-500`}
                      style={{ width: `${Math.min(100, (count / products.length) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-200">
          <div className="flex flex-col h-full">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <p className="text-sm text-gray-600 mb-6">Manage your fashion inventory efficiently</p>
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={onAddProduct}
                  className="p-4 bg-white rounded-xl border border-indigo-200 hover:border-indigo-300 hover:shadow-sm transition-all duration-200 group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-indigo-100 rounded-lg">
                      <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700">Add New Item</span>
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
                    <span className="text-sm font-medium text-gray-700">Check Low Stock</span>
                  </div>
                </button>
                <button
                  onClick={() => setSortBy('popular')}
                  className="p-4 bg-white rounded-xl border border-red-200 hover:border-red-300 hover:shadow-sm transition-all duration-200 group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-red-100 rounded-lg">
                      <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700">View Bestsellers</span>
                  </div>
                </button>
                <button
                  onClick={() => setFilterCategory('new-arrivals')}
                  className="p-4 bg-white rounded-xl border border-emerald-200 hover:border-emerald-300 hover:shadow-sm transition-all duration-200 group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-emerald-100 rounded-lg">
                      <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <span className="text-sm font-medium text-gray-700">New Arrivals</span>
                  </div>
                </button>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-indigo-200">
              <div className="text-sm text-gray-600">
                <span className="font-medium">Inventory Tip:</span> Keep popular sizes well-stocked
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductsTab