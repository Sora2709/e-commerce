import React, { useState } from 'react'
import EmptyState from './EmptyState'
import { icons } from './adminIcons'

const OrdersTab = ({ 
  orders, 
  loading, 
  onRefresh, 
  onViewOrder, 
  onUpdateOrderStatus, 
  getOrderStatus, 
  formatCurrency,
  formatDate,
  setActiveTab
}) => {
  const [orderStatusFilter, setOrderStatusFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('newest')

  const getStatusColor = (status) => {
    const colors = {
      pending: 'from-amber-500 to-yellow-500',
      confirmed: 'from-blue-500 to-cyan-500',
      processing: 'from-purple-500 to-violet-500',
      shipped: 'from-indigo-500 to-blue-500',
      delivered: 'from-emerald-500 to-green-500',
      cancelled: 'from-red-500 to-pink-500'
    }
    return colors[status] || 'from-gray-500 to-gray-600'
  }

  const getStatusBgColor = (status) => {
    const colors = {
      pending: 'bg-amber-50 text-amber-700 border-amber-200',
      confirmed: 'bg-blue-50 text-blue-700 border-blue-200',
      processing: 'bg-purple-50 text-purple-700 border-purple-200',
      shipped: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      delivered: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      cancelled: 'bg-red-50 text-red-700 border-red-200'
    }
    return colors[status] || 'bg-gray-50 text-gray-700 border-gray-200'
  }

  const getFilteredOrders = () => {
    let filtered = orders
    
    if (orderStatusFilter !== 'all') {
      filtered = filtered.filter(order => getOrderStatus(order) === orderStatusFilter)
    }
    
    if (searchTerm) {
      filtered = filtered.filter(order => 
        order._id?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerInfo?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customerInfo?.email?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    filtered.sort((a, b) => {
      switch(sortBy) {
        case 'newest': return new Date(b.createdAt) - new Date(a.createdAt)
        case 'oldest': return new Date(a.createdAt) - new Date(b.createdAt)
        case 'price-high': return (b.totalPrice || 0) - (a.totalPrice || 0)
        case 'price-low': return (a.totalPrice || 0) - (b.totalPrice || 0)
        default: return 0
      }
    })
    
    return filtered
  }

  const filteredOrders = getFilteredOrders()

  // Calculate stats
  const totalOrders = orders.length
  const pendingOrders = orders.filter(order => getOrderStatus(order) === 'pending').length
  const shippedOrders = orders.filter(order => getOrderStatus(order) === 'shipped').length
  const deliveredOrders = orders.filter(order => getOrderStatus(order) === 'delivered').length
  const totalRevenue = orders.reduce((sum, order) => sum + (order.totalPrice || 0), 0)
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0
  const processingOrders = orders.filter(order => getOrderStatus(order) === 'processing').length

  // Stats Cards
  const statCards = [
    {
      title: 'Total Revenue',
      value: formatCurrency(totalRevenue),
      change: `Avg: ${formatCurrency(avgOrderValue)}`,
      isPositive: totalRevenue > 0,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-blue-500 to-blue-600',
      trendColor: 'text-blue-500',
      onClick: () => setActiveTab('analytics')
    },
    {
      title: 'Pending Orders',
      value: pendingOrders,
      change: `${((pendingOrders / totalOrders) * 100).toFixed(0)}% of total`,
      isPositive: pendingOrders === 0,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-amber-500 to-amber-600',
      trendColor: 'text-amber-500',
      onClick: () => setOrderStatusFilter('pending')
    },
    {
      title: 'In Processing',
      value: processingOrders,
      change: `${((processingOrders / totalOrders) * 100).toFixed(0)}% of total`,
      isPositive: true,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
        </svg>
      ),
      color: 'from-purple-500 to-purple-600',
      trendColor: 'text-purple-500',
      onClick: () => setOrderStatusFilter('processing')
    },
    {
      title: 'Delivered',
      value: deliveredOrders,
      change: `${((deliveredOrders / totalOrders) * 100).toFixed(0)}% completed`,
      isPositive: true,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-emerald-500 to-emerald-600',
      trendColor: 'text-emerald-500',
      onClick: () => setOrderStatusFilter('delivered')
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Order Management</h1>
            <p className="text-blue-100 mt-1">Process and track customer orders efficiently</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-2">
            <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
              {totalOrders} Total Orders
            </div>
            <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm flex items-center">
              <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
              Live Updates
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
            <h3 className="text-lg font-bold text-gray-900">Order List</h3>
            <p className="text-sm text-gray-600 mt-1">Manage and process customer orders</p>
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
              onClick={() => console.log('Export orders')}
              className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 hover:shadow-md transition-all duration-200 flex items-center space-x-2 group"
            >
              <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75l3 3m0 0l3-3m-3 3v-7.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-medium">Export CSV</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search Orders</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                placeholder="Search by ID, name, or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-400 transition-colors duration-200"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
            <select
              value={orderStatusFilter}
              onChange={(e) => setOrderStatusFilter(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-400 transition-colors duration-200"
            >
              <option value="all">All Orders</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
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
              <option value="price-high">Total: High to Low</option>
              <option value="price-low">Total: Low to High</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        {filteredOrders.length === 0 ? (
          <EmptyState
            icon={icons.emptyStates.orders}
            title={searchTerm || orderStatusFilter !== 'all' ? "No matching orders found" : "No orders yet"}
            description={searchTerm 
              ? "Try adjusting your search criteria"
              : orderStatusFilter !== 'all'
                ? `No orders with status "${orderStatusFilter}"`
                : "Orders will appear here once customers start placing orders."
            }
            action={
              (searchTerm || orderStatusFilter !== 'all') && (
                <button
                  onClick={() => {
                    setSearchTerm('')
                    setOrderStatusFilter('all')
                  }}
                  className="mt-4 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200"
                >
                  Clear Filters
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
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order Details</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredOrders.map((order) => {
                    const status = getOrderStatus(order)
                    const customerName = order.customerInfo?.name || order.user?.name || 'N/A'
                    const customerEmail = order.customerInfo?.email || order.user?.email || 'N/A'
                    const itemsCount = order.orderItems?.length || 0
                    const firstItem = order.orderItems?.[0]
                    
                    return (
                      <tr key={order._id} className="hover:bg-gray-50 transition-colors duration-200 group">
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <div className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                              #{order._id?.slice(-8).toUpperCase()}
                            </div>
                            <div className="text-xs text-gray-500 capitalize flex items-center">
                              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                              </svg>
                              {order.paymentMethod || 'Payment method'}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <div className="relative">
                              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold group-hover:scale-105 transition-transform duration-200">
                                {customerName.charAt(0).toUpperCase()}
                              </div>
                              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
                            </div>
                            <div className="ml-4">
                              <div className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-200 truncate max-w-[150px]">
                                {customerName}
                              </div>
                              <div className="text-sm text-gray-500 truncate max-w-[150px]">
                                {customerEmail}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <div className="font-medium text-gray-900">
                              {itemsCount} item{itemsCount !== 1 ? 's' : ''}
                            </div>
                            <div className="text-sm text-gray-500 truncate max-w-[200px] flex items-center">
                              {firstItem ? (
                                <>
                                  <span>{firstItem.name}</span>
                                  {itemsCount > 1 && (
                                    <span className="ml-1 text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                                      +{itemsCount - 1} more
                                    </span>
                                  )}
                                </>
                              ) : 'No items'}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <div className="font-bold text-gray-900 text-lg group-hover:scale-105 transition-transform duration-200 inline-block">
                              {formatCurrency(order.totalPrice || 0)}
                            </div>
                            {order.itemsPrice && (
                              <div className="text-sm text-gray-500">
                                Items: {formatCurrency(order.itemsPrice)}
                              </div>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-2 min-w-[120px]">
                            <span className={`inline-flex items-center justify-center px-3 py-1.5 text-xs font-semibold rounded-full border ${getStatusBgColor(status)} group-hover:shadow-sm transition-all duration-200`}>
                              <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${getStatusColor(status)} mr-2`}></div>
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </span>
                            <select
                              value={status}
                              onChange={(e) => onUpdateOrderStatus(order._id, e.target.value)}
                              disabled={status === 'delivered' || status === 'cancelled' || loading}
                              className="w-full text-xs px-2 py-1.5 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:border-gray-400"
                            >
                              <option value="pending">Pending</option>
                              <option value="confirmed">Confirmed</option>
                              <option value="processing">Processing</option>
                              <option value="shipped">Shipped</option>
                              <option value="delivered">Delivered</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <div className="text-gray-900 font-medium">
                              {formatDate ? formatDate(order.createdAt) : new Date(order.createdAt).toLocaleDateString()}
                            </div>
                            <div className="text-sm text-gray-500">
                              {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => onViewOrder(order)}
                              className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-200 group/action"
                              title="View Order Details"
                            >
                              <svg className="w-4 h-4 group-hover/action:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => console.log('Print invoice', order._id)}
                              className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-lg transition-all duration-200 group/action"
                              title="Print Invoice"
                            >
                              <svg className="w-4 h-4 group-hover/action:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            {/* Summary Footer */}
            <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-t border-gray-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-sm text-gray-600">
                  Showing <span className="font-semibold text-gray-900">{filteredOrders.length}</span> of{' '}
                  <span className="font-semibold text-gray-900">{orders.length}</span> orders
                  {(searchTerm || orderStatusFilter !== 'all') && (
                    <span className="ml-2 text-blue-600 text-xs bg-blue-50 px-2 py-1 rounded-full">
                      {searchTerm ? `Search: "${searchTerm}"` : `Filter: ${orderStatusFilter}`}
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

      {/* Order Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Status Distribution</h3>
          <div className="space-y-3">
            {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((status) => {
              const count = orders.filter(order => getOrderStatus(order) === status).length
              const percentage = totalOrders > 0 ? (count / totalOrders) * 100 : 0
              
              return (
                <div key={status} className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${getStatusColor(status)}`}></div>
                      <span className="text-sm text-gray-600 capitalize">{status}</span>
                    </div>
                    <div className="text-sm font-medium text-gray-900">{count} ({percentage.toFixed(0)}%)</div>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${getStatusColor(status)} rounded-full transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="lg:col-span-2 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Order Processing Tips</h3>
              <p className="text-sm text-gray-600 mt-1">Best practices for efficient order management</p>
            </div>
            <div className="flex space-x-3 mt-4 lg:mt-0">
              <button className="px-4 py-2.5 bg-white text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 hover:shadow-sm transition-all duration-200 flex items-center space-x-2 group">
                <svg className="w-4 h-4 text-gray-500 group-hover:text-gray-700 transition-colors duration-200" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="font-medium">View Guide</span>
              </button>
              <button className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 hover:shadow-md transition-all duration-200 flex items-center space-x-2 group">
                <svg className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                </svg>
                <span className="font-medium">Get Support</span>
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-white rounded-xl border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-emerald-50 rounded-lg">
                  <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">On-time Delivery</p>
                  <p className="text-xs text-gray-500 mt-0.5">98% of orders delivered on schedule</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-white rounded-xl border border-gray-100">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-amber-50 rounded-lg">
                  <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Avg Processing Time</p>
                  <p className="text-xs text-gray-500 mt-0.5">2.4 hours per order</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrdersTab